import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  COMMAND_SECONDS,
  MAX_KEPT_FILES_BYTES,
  type TerminalSetup,
  type TerminalSessionInfo,
  type TerminalExecResult,
  type TerminalFileRead,
  type TerminalFileSave,
  type TerminalFilesView,
  type GitRepoView,
  type PlaygroundSetups,
  PLAYGROUND_NAME,
} from '@cyberstars/shared/terminal';
import { GIT_COURSE_KEY } from '@cyberstars/shared/constants';
import { findProject } from '@cyberstars/shared/projects';
import { projectLang, type ProjectLang } from '@cyberstars/shared/projects-ro';
import { PROJECTS_DIR } from '@cyberstars/content/paths';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { contentDir } from './paths.js';
import { inLine } from './run-waits.js';
import { addGuestSandboxSource, makeRoomForGuest } from './guest-sandboxes.js';
import {
  dockerExec,
  dockerOutcome,
  killLeftovers,
  SANDBOX_KEEPALIVE,
} from '@cyberstars-framework/sandbox/docker';
import { sandbox, SANDBOX_LABEL } from './sandbox.js';
import { readGitState } from './git-state.js';
import { listFiles, readFile, writeFile } from './terminal-files.js';
import { LINUX_SANDBOX_IMAGE } from '../runtimes/registry.js';

// Loaded only when a signed-in student's project keeps its files: the
// repository brings the database's settings with it, and check:tests starts
// lesson sessions without them
const projectsRepo = () => import('../repositories/projects.repository.js');

const IMAGE = LINUX_SANDBOX_IMAGE;
const IDLE_TTL = 15 * 60 * 1000;
// A playground is tried and left while the student reads on, so its sandbox
// goes sooner; Restart starts it again
const PLAYGROUND_IDLE_TTL = 10 * 60 * 1000;
// The status `timeout` ends with when it stopped what it ran
const TIMEOUT_STATUS = 124;
// The status of a command whose shell was killed (128 + SIGKILL): the sandbox
// ran out of memory, or the student killed the shell
const KILLED_STATUS = 137;
// How docker's words begin when it can't start a process in the sandbox
const NOT_STARTED = 'OCI runtime exec failed: ';
// How much is shown of a command stopped for printing too much, in characters:
// the whole 1 MB can be half a million lines, which freeze the page
const CUT_OUTPUT_SHOWN = 32 * 1024;
// Each session is a live 128 MB sandbox container, so the total must be bounded
// or a burst of /session calls OOMs the box. Mirrors the code sandbox's global cap.
const MAX_SESSIONS = Number(process.env.TERMINAL_MAX_SESSIONS ?? 50);
// A student or guest has a session per open terminal tab; past a few, a new
// one closes their oldest, so a script can't pile them up. A playground
// closes their other playground first, and is the one to go before a
// lesson's terminal, so trying one never takes the mission's away.
const MAX_SESSIONS_PER_OWNER = 3;
// A signed-in student's Linux project keeps the newest of their commands with
// its files (MAX_KEPT_FILES_BYTES), for its checks, at most so many and so
// long together
const HISTORY_KEPT = 1000;
const HISTORY_KEPT_CHARS = 100_000;
// The longest folder pwd can name
const PATH_MAX = 4096;
// What a command printed is kept beside it for the `printed` check: the start
// of a long output only, and the session's outputs together under a total,
// the oldest dropped first
const PRINTED_KEPT = 64 * 1024;
const PRINTED_KEPT_TOTAL = 1024 * 1024;

interface Session {
  ownerKey: string;
  containerId: string;
  cwd: string;
  history: string[];
  // What each command of `history` printed, as the sandbox sent it; null for
  // one that timed out or failed to run, a kept project's earlier commands and
  // one whose output was dropped for the total
  printed: (string | null)[];
  printedChars: number;
  // The oldest command whose output may still be kept
  printedFrom: number;
  lastActivity: number;
  // The network a guest's session counts against (guest-sandboxes.ts)
  guestIp?: string;
  // The lesson the session was started for, whose judge it answers to, in
  // the language of its files
  lesson?: SessionLesson;
  // The Linux project the session was started for, whose judge it answers to,
  // and the language of its files, whose checks it answers to and whose kept
  // files it keeps
  project?: string;
  projectLang?: ProjectLang;
  // The setup's programs, spared when a command's leftovers go: each as
  // `pid:start`, its start time from /proc, because a pid freed when the
  // student kills one can go to a process of theirs
  keep: string[];
  // The signed-in student whose project files this session keeps
  keeperId?: number;
  // What makes it the session that keeps them (`keepers`)
  keepClaim?: object;
  // A Git lesson's: the repository is read after every command, for the tutor
  git?: boolean;
  // The repository as the last read left it
  repo?: GitRepoView;
  // One with a file panel: every answer carries the home folder's files
  filePanel?: boolean;
  // A playground's (`<slug>-play.json`): no lesson, so never judged
  playground?: boolean;
}

// A lesson's identity as its session keeps it: the check judges this lesson,
// in this language, whatever the request names
interface SessionLesson {
  courseKey: string;
  lessonSlug: string;
  lang: 'en' | 'ro';
}

const sessions = new Map<string, Session>();
const executing = new Set<string>();
// The tutor's file reads still running, per session: the judge waits for them
// before its probes, since it must have the session to itself
const tutorReads = new Map<string, Set<Promise<unknown>>>();

// A student's project is kept by its newest session alone: one open in two
// tabs, or the one Reset closed, would otherwise write its older files over
// the newer ones. Keyed by `keptKey`, with the save on its way for each.
// Each language of a project keeps its own files, so switching the site's
// language starts that language's and leaves the other's for when it's back.
const keepers = new Map<string, object>();
const saving = new Map<string, Promise<void>>();

function keptKey(userId: number, slug: string, lang: ProjectLang): string {
  return `${userId}/${slug}/${lang}`;
}

addGuestSandboxSource((ip) =>
  [...sessions]
    .filter(([, s]) => s.guestIp === ip)
    .map(([id, s]) => ({
      lastActivity: s.lastActivity,
      busy: executing.has(id),
      close: () => void destroySession(id),
    })),
);

let gcTimer: ReturnType<typeof setInterval> | null = null;

// At the global cap, free one slot by destroying the least-recently-active
// session that isn't mid-command. A session currently executing is never
// evicted (it would kill a live command). `preferOwnerKey` recycles the
// requesting owner's own idle session first, so an owner spamming /session
// reclaims their own footprint before evicting other users' idle sessions.
function evictLruIdleSession(preferOwnerKey?: string): void {
  let lruId: string | null = null;
  let oldest = Infinity;
  for (const [id, s] of sessions) {
    if (executing.has(id)) continue;
    if (preferOwnerKey !== undefined && s.ownerKey !== preferOwnerKey) continue;
    if (s.lastActivity < oldest) {
      oldest = s.lastActivity;
      lruId = id;
    }
  }
  // No idle session owned by the requester, so fall back to the global LRU idle.
  if (!lruId && preferOwnerKey !== undefined) {
    evictLruIdleSession();
    return;
  }
  if (lruId) void destroySession(lruId);
}

function startGC() {
  if (gcTimer) return;
  gcTimer = setInterval(() => {
    const now = Date.now();
    for (const [id, s] of sessions) {
      if (now - s.lastActivity > (s.playground ? PLAYGROUND_IDLE_TTL : IDLE_TTL)) {
        destroySession(id).catch(() => {});
      }
    }
  }, 60_000);
  gcTimer.unref();
}

// Translated sandbox filesystems live in a ro/ subfolder beside the English
// source (packages/content/lessons/linux/ro/<slug>-setup.json), mirroring
// lesson prose translations. English stays the source of truth; a missing RO
// variant falls back to it so a course can be translated one lesson at a time.
export function loadSetup(
  courseKey: string,
  lessonSlug: string,
  lang?: string,
): TerminalSetup | null {
  const base = contentDir(courseKey);
  if (lang === 'ro') {
    const roPath = path.join(base, 'ro', `${lessonSlug}-setup.json`);
    if (fs.existsSync(roPath)) return JSON.parse(fs.readFileSync(roPath, 'utf-8'));
  }
  const filePath = path.join(base, `${lessonSlug}-setup.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

// A lesson's playground: the setup its `<slug>-play.json` keeps under
// `name`, the same in every language. A lesson or a name that has none is
// "not found".
export function loadPlayground(courseKey: string, lessonSlug: string, name: string): TerminalSetup {
  if (!PLAYGROUND_NAME.test(lessonSlug) || !PLAYGROUND_NAME.test(name)) {
    throw new AppError(404, 'Playground not found');
  }
  const filePath = path.join(contentDir(courseKey), `${lessonSlug}-play.json`);
  if (!fs.existsSync(filePath)) throw new AppError(404, 'Playground not found');
  const setups = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as PlaygroundSetups;
  if (!Object.hasOwn(setups, name)) throw new AppError(404, 'Playground not found');
  return setups[name];
}

// A Linux project's starting files sit beside its steps
// (packages/content/projects/linux/<slug>-setup.json), the Romanian ones in
// ro/ (`lang` is already the project's, `projectLang`). A slug outside the
// catalog is a 404, so no other file is read.
export function loadProjectSetup(slug: string, lang: ProjectLang = 'en'): TerminalSetup | null {
  if (!findProject('linux', slug)) throw new AppError(404, 'Project not found');
  const dir = path.join(PROJECTS_DIR, 'linux', lang === 'ro' ? 'ro' : '');
  const filePath = path.join(dir, `${slug}-setup.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export function createSession(
  courseKey: string,
  lessonSlug: string,
  ownerKey: string,
  lang?: string,
  guestIp?: string,
): Promise<TerminalSessionInfo> {
  return named(
    startSession(loadSetup(courseKey, lessonSlug, lang), ownerKey, guestIp, {
      lesson: { courseKey, lessonSlug, lang: lang === 'ro' ? 'ro' : 'en' },
      git: courseKey === GIT_COURSE_KEY,
    }),
    `lesson ${courseKey}/${lessonSlug} (${lang ?? 'en'})`,
  );
}

// A playground of a lesson's text: its own sandbox, judged by nothing, so a
// check on it is turned away as one on another lesson's session is
export function createPlaygroundSession(
  courseKey: string,
  lessonSlug: string,
  name: string,
  ownerKey: string,
  guestIp?: string,
): Promise<TerminalSessionInfo> {
  return named(
    startSession(loadPlayground(courseKey, lessonSlug, name), ownerKey, guestIp, {
      playground: true,
      beside: { courseKey, lessonSlug },
    }),
    `playground ${courseKey}/${lessonSlug} ${name}`,
  );
}

// A setup command that failed is a broken lesson, so the error, which only
// the server's log shows, says which one
class SetupFailed extends Error {}

async function named<T>(starting: Promise<T>, source: string): Promise<T> {
  try {
    return await starting;
  } catch (err) {
    if (err instanceof SetupFailed) {
      throw new Error(`The setup of ${source} failed: ${err.message}`, { cause: err });
    }
    throw err;
  }
}

// A signed-in student's project starts where they left it (`userId`) in the
// project's language for the page's `lang`, unless `fresh` asks for its own
// files again, which forgets what was kept in that language; a guest's always
// starts from them and keeps nothing
export async function createProjectSession(
  slug: string,
  ownerKey: string,
  guestIp?: string,
  keeper?: { userId: number; fresh?: boolean },
  lang?: string,
): Promise<TerminalSessionInfo> {
  const project = findProject('linux', slug);
  if (!project) throw new AppError(404, 'Project not found');
  const shownIn = projectLang(project, lang);
  const setup = loadProjectSetup(slug, shownIn);
  let kept: KeptFiles | null = null;
  let claim: object | undefined;
  if (keeper) {
    // From now on this session keeps the files, and a save of an older one
    // still on its way lands before they are read or deleted
    const repo = await projectsRepo();
    const key = keptKey(keeper.userId, slug, shownIn);
    claim = {};
    keepers.set(key, claim);
    try {
      await saving.get(key);
      if (keeper.fresh) await repo.deleteTerminal(keeper.userId, slug, shownIn);
      // A failed read stops here: a session started from the project's own
      // files would write over the kept ones with its first command
      else kept = await repo.findTerminal(keeper.userId, slug, shownIn);
    } catch (err) {
      if (keepers.get(key) === claim) keepers.delete(key);
      throw err;
    }
  }
  return named(
    startSession(setup, ownerKey, guestIp, {
      project: slug,
      keeperId: keeper?.userId,
      kept,
      keepClaim: claim,
      projectLang: shownIn,
    }),
    `project linux/${slug} (${shownIn})`,
  );
}

interface KeptFiles {
  files: Uint8Array;
  cwd: string;
  history: string[];
}

// A lesson's session names the lesson, a Linux project's the project and, for
// a signed-in student, who keeps its files; a Git lesson's says so
interface SessionKind {
  lesson?: SessionLesson;
  project?: string;
  keeperId?: number;
  kept?: KeptFiles | null;
  keepClaim?: object;
  projectLang?: ProjectLang;
  git?: boolean;
  playground?: boolean;
  // The lesson a playground sits in, whose terminal its room never comes from
  beside?: Pick<SessionLesson, 'courseKey' | 'lessonSlug'>;
}

async function startSession(
  setup: TerminalSetup | null,
  ownerKey: string,
  guestIp: string | undefined,
  {
    lesson,
    project,
    keeperId,
    kept = null,
    keepClaim,
    projectLang,
    git,
    playground,
    beside,
  }: SessionKind,
): Promise<TerminalSessionInfo> {
  let cwd = kept?.cwd ?? setup?.cwd ?? '/home/student';
  let files: TerminalFilesView | undefined;

  let owned = [...sessions].filter(([, s]) => s.ownerKey === ownerKey);
  if (playground) {
    for (const [id, s] of owned) if (s.playground) void destroySession(id);
    owned = owned.filter(([, s]) => !s.playground);
  }
  if (owned.length >= MAX_SESSIONS_PER_OWNER) {
    // A playground's room comes from the oldest terminal of another lesson,
    // never from the one of the page it is on; when every one is of that
    // lesson (the same lesson in three tabs), it starts beside them, one over
    // the cap at most, as an owner has one playground
    const gone = beside
      ? owned.find(
          ([, s]) =>
            s.lesson?.courseKey !== beside.courseKey || s.lesson?.lessonSlug !== beside.lessonSlug,
        )
      : (owned.find(([, s]) => s.playground) ?? owned[0]);
    if (gone) void destroySession(gone[0]);
  }
  if (guestIp) makeRoomForGuest(guestIp);
  // Bound total live containers before spinning up another one.
  if (sessions.size >= MAX_SESSIONS) evictLruIdleSession(ownerKey);

  // The session is counted from now on, while its container is still starting,
  // so sessions asked for together can't slip past the caps above. It counts as
  // executing until it's ready, which keeps the eviction off it.
  const sessionId = crypto.randomUUID();
  const session: Session = {
    ownerKey,
    containerId: '',
    cwd,
    history: kept ? [...kept.history] : [],
    printed: kept ? kept.history.map(() => null) : [],
    printedChars: 0,
    printedFrom: 0,
    lastActivity: Date.now(),
    guestIp,
    lesson,
    project,
    projectLang,
    keep: [],
    keeperId,
    keepClaim,
    git,
    filePanel: setup?.filePanel === true,
    playground,
  };
  sessions.set(sessionId, session);
  executing.add(sessionId);

  try {
    session.containerId = await dockerExec([
      'run',
      '-d',
      '--rm',
      `--label=${SANDBOX_LABEL}`,
      '--network=none',
      '--memory=128m',
      '--pids-limit=64',
      '--cpus=0.5',
      '--cap-drop=ALL',
      '--security-opt=no-new-privileges',
      '--read-only',
      // `exec`, or a script can't be run by its path (`./s.sh`): a tmpfs is
      // noexec unless told. /tmp keeps the default
      '--tmpfs=/home/student:size=16m,mode=0777,exec',
      '--tmpfs=/tmp:size=4m,mode=0777',
      IMAGE,
      ...SANDBOX_KEEPALIVE,
    ]);
    const { containerId } = session;
    // Closed while its container was starting (a newer session of the same
    // owner, say): the container has nobody left to remove it
    if (sessions.get(sessionId) !== session) {
      void dockerExec(['rm', '-f', containerId], 5000).catch(() => {});
      throw new Error('Session not found');
    }

    if (kept) {
      await dockerExec(
        ['exec', '-i', containerId, 'sh', '-c', 'base64 -d | tar xzf - -C /home/student'],
        20_000,
        Buffer.from(kept.files).toString('base64'),
      );
      // A folder that isn't there any more (one in /tmp, which starts empty)
      // would stop every command at its `cd`, so the project's own is used
      try {
        await dockerExec(['exec', session.containerId, 'test', '-d', cwd]);
      } catch {
        cwd = setup?.cwd ?? '/home/student';
        session.cwd = cwd;
      }
    } else if (setup) {
      for (const dir of setup.dirs) {
        await dockerExec(['exec', containerId, 'mkdir', '-p', `/home/student/${dir}`]);
      }
      for (const file of setup.files) {
        const fullPath = file.path.startsWith('/') ? file.path : `/home/student/${file.path}`;
        const dir2 = fullPath.substring(0, fullPath.lastIndexOf('/'));
        if (dir2 && dir2 !== '/home/student') {
          await dockerExec(['exec', containerId, 'mkdir', '-p', dir2]);
        }
        await dockerExec(
          ['exec', '-i', containerId, 'bash', '-c', `cat > '${fullPath.replace(/'/g, "'\\''")}'`],
          10_000,
          file.content,
        );
      }
      if (setup.commands?.length) await runSetupCommands(containerId, setup);
    }

    for (const [i, program] of (setup?.processes ?? []).entries()) {
      session.keep.push(await startProgram(containerId, i, program));
    }

    // The first command's `$?` is 0, as in a new shell
    await dockerExec(
      ['exec', '-i', containerId, 'bash', '-c', 'cat > /tmp/.cwd && echo 0 > /tmp/.exit'],
      10_000,
      cwd,
    );
    if (git) await readRepo(session, cwd);
    if (session.filePanel) files = await listFiles(containerId);
  } catch (err) {
    void destroySession(sessionId);
    throw err;
  } finally {
    executing.delete(sessionId);
  }

  startGC();

  return { sessionId, cwd, intro: setup?.intro, ...(files && { files }) };
}

function keepPrinted(session: Session, at: number, output: string): void {
  // A slice of a longer string keeps the whole of it alive in V8, up to the
  // 1 MB a command may print; a copy lets the rest go
  const kept =
    output.length > PRINTED_KEPT
      ? Buffer.from(output.slice(0, PRINTED_KEPT), 'utf8').toString('utf8')
      : output;
  session.printed[at] = kept;
  session.printedChars += kept.length;
  while (session.printedChars > PRINTED_KEPT_TOTAL && session.printedFrom < at) {
    const oldest = session.printed[session.printedFrom];
    if (oldest !== null) session.printedChars -= oldest.length;
    session.printed[session.printedFrom] = null;
    session.printedFrom += 1;
  }
}

// How many of the session's commands `history` lists, the newest ones
const HISTORY_SHOWN = 100;

function shellQuote(text: string): string {
  return `'${text.replace(/'/g, "'\\''")}'`;
}

// What a shell knows that the next command's shell should too: the variables
// (plain and exported), aliases and functions, written after each command
// and read back before the next. Only the shell that runs the student's next
// command reads it, never the judge's probes or a setup's programs. /tmp
// holds 4 MB, so a state past its limit isn't written.
const SHELL_STATE = '/tmp/.shell';
const SHELL_STATE_MAX = 256 * 1024;
// Bash's own variables, left out of the state: the read-only ones would start
// every command with an error once read back, the rest change by themselves
// or do something when set (RANDOM seeds, SECONDS restarts the clock,
// BASH_ARGV0 renames the shell). PWD comes from the folder.
const BASH_OWN = [
  'BASH*',
  ...['DIRSTACK', 'EPOCHREALTIME', 'EPOCHSECONDS', 'EUID', 'FUNCNAME', 'GROUPS', 'HISTCMD'],
  ...['LINENO', 'PIPESTATUS', 'PPID', 'PWD', 'RANDOM', 'SECONDS', 'SHELLOPTS', 'SHLVL'],
  ...['SRANDOM', 'UID', '_'],
].join('|');

// The script a command runs in: a fresh `bash -s` that gets the session's
// history, folder, state and the last command's exit status first, so to the
// student it is one shell. Aliases work only when told (a shell reading a
// script ignores them) and only from the line after they are read, so the
// state comes on a line of its own. A state that can't be read is passed
// over in silence: the command runs all the same.
//
// The command and everything after it are one list, which bash reads whole
// before it runs any of it, so a command reading its stdin (`cat`, `read`)
// can't eat what follows. An end of line and an empty line follow the
// command, so a closing `&`, `\` or `#` comment stays the student's. Their
// own aliases and functions apply on that line too, so ours go by `\builtin`
// and the programs by their path; `>|` writes over noclobber, and what comes
// after runs with errors and xtrace sent nowhere.
//
// A command that ends the shell early (`exit`, a fatal error such as setting
// a read-only variable, `set -e`) leaves through the EXIT trap, which keeps
// the state and `$?` all the same and ends the script as a success, so the
// student gets what was printed. Nothing closes: `exit` only prints `exit`,
// as bash does as it leaves. Subshells don't run the trap, and the normal
// end takes it away first; a `trap ... EXIT` of the student's own replaces it
// for that command. A command stopped at the time limit runs it too, but
// `timeout` still fails the run.
//
// The aliases come last in the state: a function's body is read again when
// the state is, and the ones it was written before mustn't change it. The
// state is written to the side and moved in place only once whole and within
// its limit, past which the student is told.
function commandScript(command: string, history: string[]): string {
  const past = history.slice(-HISTORY_SHOWN).map((line) => `history -s ${shellQuote(line)}`);
  const write = [
    '\\builtin set +e +o pipefail',
    '\\builtin mapfile -t __cyberstars_names < <(\\builtin compgen -v)',
    '{ for __cyberstars_name in "${__cyberstars_names[@]}"; do ' +
      `case $__cyberstars_name in ${BASH_OWN}) ;; *) \\builtin declare -p -- "$__cyberstars_name" ;; esac; done; ` +
      '\\builtin declare -f; \\builtin declare -Fx; \\builtin alias -p; } ' +
      `| /usr/bin/head -c ${SHELL_STATE_MAX + 1} >| ${SHELL_STATE}.new`,
    '__cyberstars_status="${PIPESTATUS[*]}"',
    `__cyberstars_size=$(/usr/bin/stat -c %s ${SHELL_STATE}.new)`,
    `if [[ $__cyberstars_status == "0 0" ]] && (( __cyberstars_size <= ${SHELL_STATE_MAX} )); ` +
      `then /usr/bin/mv -f ${SHELL_STATE}.new ${SHELL_STATE}; ` +
      `else /usr/bin/rm -f ${SHELL_STATE}.new; (( __cyberstars_size > ${SHELL_STATE_MAX} )) && ` +
      `\\builtin echo ${shellQuote(`bash: variables, aliases and functions over ${SHELL_STATE_MAX / 1024} KB in all, so what this command changed in them is not kept`)}; fi`,
  ].join('; ');
  const keep = `\\builtin pwd >| /tmp/.cwd; ( ${write} )`;
  const early =
    '{ \\builtin echo $? >| /tmp/.exit; ' +
    'if [[ $BASH_COMMAND == exit || $BASH_COMMAND == "exit "* ]]; then \\builtin echo exit; fi; ' +
    `${keep}; } 2>/dev/null; \\builtin exit 0`;
  return [
    'shopt -s expand_aliases',
    ...past,
    'cd -- "$(< /tmp/.cwd)" || { echo 1 >| /tmp/.exit; pwd >| /tmp/.cwd; exit 0; }',
    `source ${SHELL_STATE} </dev/null >/dev/null 2>&1`,
    `\\builtin trap ${shellQuote(early)} EXIT`,
    `(\\builtin exit $(< /tmp/.exit)) 2>/dev/null; { ${command}`,
    '',
    `} 2>&1; { \\builtin echo $? >| /tmp/.exit; \\builtin trap - EXIT; ${keep}; } 2>/dev/null`,
  ].join('\n');
}

// Starts one of the setup's programs: a shell reading its script from a pipe
// of its own. It runs through a link named after `cmd`'s program, so the
// process is called that (`pgrep`, `pkill`, `ps -e` and `top` go by it), and
// `exec -a` gives it `cmd` as its command line (`ps aux`). The script ignores a
// polite stop when the program is stubborn, builds a string that holds its
// memory, then reads the pipe forever and throws every line away: the student
// can write to the pipe too, and nothing they write there may run in a
// process the cleanup spares. Returns its pid and start time (`pid:start`).
async function startProgram(
  containerId: string,
  i: number,
  program: { cmd: string; memoryMb?: number; stubborn?: boolean },
): Promise<string> {
  const dir = `/tmp/.program${i}`;
  const base = program.cmd.trim().split(/\s+/)[0].split('/').pop() ?? '';
  const name = /^[\w.-]+$/.test(base) ? base : 'program';
  const script = [
    ...(program.stubborn ? ["trap '' TERM INT HUP"] : []),
    ...(program.memoryMb
      ? [`x=$(head -c ${Math.round(program.memoryMb * 1024 * 1024)} /dev/zero | tr '\\0' a)`]
      : []),
    'while :; do read -r _; done',
  ];
  // One exec: make the link and the pipe, start the program, print its pid,
  // then hand it its script (this exec's stdin) through the pipe
  const pid = await dockerExec(
    [
      'exec',
      '-i',
      containerId,
      'bash',
      '-c',
      `mkdir ${dir} && ln -s /bin/bash ${dir}/${name} && mkfifo ${dir}/pipe && ` +
        `{ exec -a ${shellQuote(program.cmd)} ${dir}/${name} 0<>${dir}/pipe >/dev/null 2>&1 & } && ` +
        `echo "$!:$(${START_TIME('$!')})" && cat > ${dir}/pipe`,
    ],
    10_000,
    script.join('\n') + '\n',
  );
  return pid.trim();
}

// Who made a setup's commits, and when, unless a command says otherwise
// (`GIT_AUTHOR_NAME=Maria git commit ...` for a teammate's), so its commit
// ids are the same for every student and a lesson can name them
const SETUP_GIT_ENV = {
  GIT_AUTHOR_NAME: 'CyberStars',
  GIT_AUTHOR_EMAIL: 'lessons@example.com',
  GIT_AUTHOR_DATE: '2026-01-05T09:00:00Z',
  GIT_COMMITTER_NAME: 'CyberStars',
  GIT_COMMITTER_EMAIL: 'lessons@example.com',
  GIT_COMMITTER_DATE: '2026-01-05T09:00:00Z',
};
// A long prepared history is still one exec, a few seconds at most
const SETUP_COMMANDS_TIMEOUT = 20_000;

// Runs a setup's commands one after the other in one exec, as the student, in
// the setup's folder. The first that fails stops them, its output in the
// error, so a session never starts from half a setup. What they print goes to
// a file, not to the student, and what they leave running is stopped. Each
// reads an empty stdin: bash reads the script from stdin, so a command reading
// its own (`cat`, `git hash-object --stdin`) would eat the commands after it.
// Each runs in a subshell, so a `cd` or an `export` in one doesn't carry on.
async function runSetupCommands(containerId: string, setup: TerminalSetup): Promise<void> {
  const commands = setup.commands ?? [];
  const script = [
    `cd ${shellQuote(setup.cwd)} || exit 1`,
    ...Object.entries(SETUP_GIT_ENV).map(([name, value]) => `export ${name}=${shellQuote(value)}`),
    ...commands.map(
      (command, i) =>
        `( ${command}\n) </dev/null >/tmp/.setup 2>&1 || ` +
        `{ echo ${shellQuote(`command ${i + 1} (${command}) failed:`)}; cat /tmp/.setup; exit 1; } >&2`,
    ),
    'rm -f /tmp/.setup',
  ];
  try {
    await dockerExec(
      ['exec', '-i', containerId, 'bash', '-s'],
      SETUP_COMMANDS_TIMEOUT,
      script.join('\n') + '\n',
    );
  } catch (err) {
    throw new SetupFailed(err instanceof Error ? err.message : String(err), { cause: err });
  }
  await killLeftovers(containerId);
}

// A shell command printing when the process `pid` started, in clock ticks
// since boot (field 22 of /proc/<pid>/stat, counted after the name, which
// may hold spaces and brackets). It doesn't change when the process execs.
const START_TIME = (pid: string) => `sed 's/.*) //' /proc/${pid}/stat 2>/dev/null | cut -d' ' -f20`;

// Like killLeftovers, but sparing the setup's programs: everything else of the
// student's is stopped first, so nothing can fork while the rest is killed.
// A program is known by its pid and start time, so a process of the student's
// that got the pid of one they killed is stopped too. With none to spare,
// `kill -9 -1` stops them all at once. Then it looks again, and kills again,
// until nothing of the student's is left; it fails when something still is,
// or when it can't look (a fork of its own failed, say). A process that ended
// and waits to be reaped runs nothing and doesn't count, nor does the sleep
// PID 1 starts again each time it is killed (SANDBOX_KEEPALIVE): a child of
// PID 1 in PID 1's own session, running the sleep binary itself. A `sleep`
// the student left in the background is a child of PID 1 too once its shell
// ends, but in the session of the `docker exec` that started it, and no
// process can join PID 1's. Rejects when docker fails or runs out of time
// too, as something of the student's may still run.
export function killLeftoversBut(containerId: string, keep: string[]): Promise<void> {
  // Sets `left` to the student's processes but PID 1, this shell and the
  // spared ones, reading the state, parent, session and start time from
  // /proc/<pid>/stat (fields 3, 4, 6 and 22, counted after the name, see
  // START_TIME)
  const look =
    'look() { all=$(ps -o pid= -u student) || return 1; left=; for p in $all; do ' +
    'case " 1 $$ " in *" $p "*) continue ;; esac; ' +
    `st=$(sed 's/.*) //' /proc/$p/stat 2>/dev/null) || { [ -e /proc/$p ] && return 1; continue; }; ` +
    'set -- $st; [ "$1" = Z ] && continue; ' +
    '[ "$2" = 1 ] && [ "$4" = 1 ] && [ "$(readlink /proc/$p/exe)" = /usr/bin/sleep ] && continue; ' +
    `case " ${keep.join(' ')} " in *" $p:\${20} "*) ;; *) left="$left $p" ;; esac; done; }`;
  const stop = keep.length
    ? 'for i in 1 2 3; do look || exit 1; kill -STOP $left 2>/dev/null; done; look || exit 1; kill -9 $left 2>/dev/null'
    : 'kill -9 -1 2>/dev/null';
  const check =
    'i=0; while [ $i -lt 20 ]; do look || exit 1; [ -z "$left" ] && exit 0; ' +
    'kill -9 $left 2>/dev/null; sleep 0.05; i=$((i + 1)); done; exit 1';
  const script = `${look}; ${stop}; ${check}`;
  return dockerExec(['exec', containerId, 'sh', '-c', script], 5_000).then(() => {});
}

// What the student left running, the setup's programs spared
function stopLeftovers(session: Session): Promise<void> {
  return session.keep.length
    ? killLeftoversBut(session.containerId, session.keep).catch(() => {})
    : killLeftovers(session.containerId);
}

// `git status` runs the clean filters the student's .gitattributes and config
// name, so whatever they start in the background is stopped after the read too
async function readRepo(session: Session, cwd: string): Promise<void> {
  session.repo = await readGitState(session.containerId, cwd);
  await stopLeftovers(session);
}

// Runs a command's script in the sandbox and gives back what the student sees
// of it. The script sends everything the command prints to its stdout, so its
// stderr holds only bash's own words about the script, or docker's or
// `timeout`'s about a sandbox that didn't run it. Those can name the
// container, so they go to the log.
async function runTyped(
  containerId: string,
  script: string,
): Promise<{ output: string; stopped?: TerminalExecResult['stopped']; ranToEnd: boolean }> {
  try {
    // The script goes in on stdin, not as an argument, so ps shows the
    // student `bash -s` rather than their command wrapped in ours
    const ran = await dockerOutcome(
      ['exec', '-i', containerId, 'timeout', String(COMMAND_SECONDS), 'bash', '-s'],
      (COMMAND_SECONDS + 2) * 1000,
      script + '\n',
    );
    // Only its end is trimmed: a first line may start with spaces (`wc`)
    const output = ran.stdout.trimEnd();
    if (ran.status === 0) return { output, ranToEnd: true };
    // `timeout` ends with 124 when it stops the command. One that ignores the
    // polite stop runs on until docker's own time is up
    const stopped = ran.status === TIMEOUT_STATUS ? 'time' : ran.stopped;
    if (stopped === 'output') {
      return { output: output.slice(0, CUT_OUTPUT_SHOWN).trimEnd(), stopped, ranToEnd: false };
    }
    if (stopped) return { output, stopped, ranToEnd: false };
    if (ran.status === KILLED_STATUS) return { output, stopped: 'killed', ranToEnd: false };
    // docker says on stdout, not stderr, that it couldn't start the command
    if (output.startsWith(NOT_STARTED)) throw new Error(output);
    const said = ran.stderr.trimEnd();
    if (said && !said.startsWith('bash: ')) throw new Error(said);
    return { output: [output, said].filter(Boolean).join('\n'), ranToEnd: false };
  } catch (e: unknown) {
    console.error('[terminal] a command could not run:', e instanceof Error ? e.message : e);
    return { output: '', stopped: 'failed', ranToEnd: false };
  }
}

export async function execCommand(
  sessionId: string,
  command: string,
  ownerKey: string,
  // Where the command counts as waiting while it's in line (run-waits.ts)
  waitKey: string | null = null,
): Promise<TerminalExecResult> {
  const session = sessions.get(sessionId);
  // A mismatched owner is reported as "not found" so a leaked sessionId reveals
  // nothing about other users' sessions.
  if (!session || session.ownerKey !== ownerKey) throw new Error('Session not found');

  if (command.length > 2000) throw new Error('Command too long');
  // A command, a file panel's read or save, or a check holds the session
  if (executing.has(sessionId)) {
    throw new AppError(409, 'A command is already running in this session');
  }

  executing.add(sessionId);
  try {
    // A command turned away for a busy server never ran, so it stays out of
    // the history the terminal judge reads
    const releaseSlot = await inLine(waitKey, (onWait) => sandbox.acquireSlot({ onWait }));
    session.lastActivity = Date.now();
    session.history.push(command);
    // Beside its command from the start, so the two lists stay in step even
    // if the run below throws
    const printedAt = session.printed.push(null) - 1;

    const script = commandScript(command, session.history);

    let ran: Awaited<ReturnType<typeof runTyped>>;
    let newCwd = session.cwd;
    let packed: Packed;
    let files: TerminalFilesView | undefined;
    try {
      ran = await runTyped(session.containerId, script);
      // The time limit stops the command, not what it sent to the background
      await stopLeftovers(session);

      try {
        const read = await dockerExec(['exec', session.containerId, 'cat', '/tmp/.cwd']);
        // pwd never writes more than a path; anything longer is the student's own
        if (read.length <= PATH_MAX) newCwd = read;
      } catch {
        /* cwd read is best-effort */
      }
      // tar and gzip are sandbox work too, so they run while the slot is held
      packed = await packFiles(session);
      // So is the read of a Git lesson's repository, in the folder the
      // command left the student in
      if (session.git) await readRepo(session, newCwd);
      // And the list of the files beside it
      if (session.filePanel) files = await listFiles(session.containerId);
    } finally {
      releaseSlot();
    }

    session.cwd = newCwd;
    // Only what a command that ran to its end printed
    if (ran.ranToEnd) keepPrinted(session, printedAt, ran.output);

    const notKept = await keepFiles(session, packed);
    return {
      output: ran.output,
      cwd: newCwd,
      ...(ran.stopped && { stopped: ran.stopped }),
      ...(notKept && { notKept }),
      ...(files && { files }),
    };
  } finally {
    executing.delete(sessionId);
  }
}

// The file panel's session: the owner's own, with the panel on, and no
// command, read or save running in it. A read and a save hold the session as
// a command does: they run as the student, and the cleanup at a command's end
// stops everything of the student's.
function panelSession(sessionId: string, ownerKey: string): Session {
  const session = sessions.get(sessionId);
  // Someone else's session is "not found", as for a command
  if (!session || session.ownerKey !== ownerKey) throw new AppError(404, 'Session not found');
  if (!session.filePanel) throw new AppError(403, 'This terminal has no file panel');
  if (executing.has(sessionId)) {
    throw new AppError(409, 'A command is already running in this session');
  }
  return session;
}

// Opens a file of the home folder for the editor
export async function readSessionFile(
  sessionId: string,
  ownerKey: string,
  path: string,
): Promise<TerminalFileRead> {
  const session = panelSession(sessionId, ownerKey);
  executing.add(sessionId);
  try {
    const releaseSlot = await sandbox.acquireSlot();
    session.lastActivity = Date.now();
    try {
      return await readFile(session.containerId, path);
    } finally {
      releaseSlot();
    }
  } finally {
    executing.delete(sessionId);
  }
}

// Writes the editor's text into a file of the home folder. It isn't a
// command: the session's history and the judge's command rules never see it,
// while its checks on the files do. After it, as after a command, a project
// keeps its files and the answer carries the files and the repository.
// `expected` is the version the editor started from, null for a file that was
// removed and is written again.
export async function saveSessionFile(
  sessionId: string,
  ownerKey: string,
  path: string,
  content: string,
  expected: string | null,
): Promise<TerminalFileSave> {
  const session = panelSession(sessionId, ownerKey);
  executing.add(sessionId);
  try {
    const releaseSlot = await sandbox.acquireSlot();
    session.lastActivity = Date.now();
    let written: Awaited<ReturnType<typeof writeFile>>;
    let packed: Packed = null;
    let files: TerminalFilesView;
    try {
      written = await writeFile(session.containerId, path, content, expected);
      if (!written.saved) return written;
      packed = await packFiles(session);
      files = await listFiles(session.containerId);
      if (session.git) await readRepo(session, session.cwd);
    } finally {
      releaseSlot();
    }
    const notKept = await keepFiles(session, packed);
    return {
      saved: true,
      version: written.version,
      files,
      ...(notKept && { notKept }),
    };
  } finally {
    executing.delete(sessionId);
  }
}

// What the tutor gets of a lesson's terminal (#734), read from the student's
// own session: a Git lesson's repository as the student has it now, and
// the file open in the panel as it is saved. The browser only names the
// session and the file; what they hold never comes from it.
export interface TutorTerminalView {
  repo?: GitRepoView;
  file?: { path: string; content: string };
}

// A session that isn't the owner's, or was started for another lesson, gives
// nothing, like one that is gone. The file is read only while nothing else
// holds the session, and the read doesn't hold it: a command the student
// types meanwhile runs as usual, and if its cleanup stops the read, the tutor
// answers without the file. The check judges only after the read ends. On a
// busy server the read waits a moment for a slot, not in the line with runs,
// and the tutor answers without the file.
const TUTOR_FILE_SLOT_WAIT_MS = 2_000;

export async function tutorTerminalView(
  sessionId: string,
  ownerKey: string,
  lesson: { courseKey: string; lessonSlug: string },
  filePath?: string,
): Promise<TutorTerminalView> {
  const session = sessions.get(sessionId);
  if (!session || session.ownerKey !== ownerKey) return {};
  if (
    session.lesson?.courseKey !== lesson.courseKey ||
    session.lesson.lessonSlug !== lesson.lessonSlug
  ) {
    return {};
  }
  const view: TutorTerminalView = {};
  if (session.git && session.repo) view.repo = session.repo;
  if (filePath === undefined || !session.filePanel || executing.has(sessionId)) return view;
  try {
    const releaseSlot = await sandbox.acquireSlot({
      signal: AbortSignal.timeout(TUTOR_FILE_SLOT_WAIT_MS),
    });
    try {
      // The session may have been taken while the read waited for its slot
      if (executing.has(sessionId)) return view;
      const read = readFile(session.containerId, filePath);
      const reads = tutorReads.get(sessionId) ?? new Set();
      tutorReads.set(sessionId, reads.add(read));
      try {
        const file = await read;
        if (file.kind === 'text') view.file = { path: filePath, content: file.content };
      } finally {
        reads.delete(read);
        if (reads.size === 0 && tutorReads.get(sessionId) === reads) tutorReads.delete(sessionId);
      }
    } finally {
      releaseSlot();
    }
  } catch {
    /* a busy server, or the read failed: the tutor answers without the file */
  }
  return view;
}

type NotKept = NonNullable<TerminalExecResult['notKept']>;
// A signed-in student's project files packed after a command, why they
// couldn't be, or null for a session that keeps nothing
type Packed = { files: Buffer<ArrayBuffer> } | { notKept: NotKept } | null;

async function packFiles(session: Session): Promise<Packed> {
  if (session.keeperId === undefined || !session.project) return null;
  if (
    keepers.get(keptKey(session.keeperId, session.project, langOf(session))) !== session.keepClaim
  ) {
    return { notKept: 'elsewhere' };
  }
  try {
    // What the home folder holds, not the folder itself: it isn't the
    // student's, so unpacking it would try to change it and fail. tar's exit
    // status comes on a line of its own, since a file it can't read (a
    // `chmod 000`) is left out of an archive that still looks whole
    const packed = await dockerExec(
      [
        'exec',
        session.containerId,
        'bash',
        '-c',
        `cd /home/student && find . -mindepth 1 -maxdepth 1 -print0 | tar czf - --null -T - 2>/dev/null | head -c ${MAX_KEPT_FILES_BYTES + 1} | base64 -w0; s=\${PIPESTATUS[1]}; echo; echo "$s"`,
      ],
      10_000,
    );
    const cut = packed.lastIndexOf('\n');
    const files = Buffer.from(packed.slice(0, Math.max(cut, 0)), 'base64');
    if (files.length > MAX_KEPT_FILES_BYTES) return { notKept: 'tooBig' };
    // Never a copy missing files, nor one the next session couldn't unpack
    if (packed.slice(cut + 1) !== '0') return { notKept: 'unreadable' };
    if (files[0] !== 0x1f || files[1] !== 0x8b) return { notKept: 'failed' };
    return { files };
  } catch (err) {
    console.error(
      `[terminal] failed to pack ${session.project} for user ${session.keeperId}:`,
      err,
    );
    return { notKept: 'failed' };
  }
}

// The newest of the commands, as many as fit both limits
function keptHistory(history: string[]): string[] {
  let from = history.length;
  let chars = 0;
  while (
    from > 0 &&
    history.length - from < HISTORY_KEPT &&
    chars + history[from - 1].length <= HISTORY_KEPT_CHARS
  ) {
    from--;
    chars += history[from].length;
  }
  return history.slice(from);
}

// Keeps a signed-in student's project files, folder and commands after a
// command; says why when they couldn't be kept
async function keepFiles(session: Session, packed: Packed): Promise<NotKept | undefined> {
  if (!packed || session.keeperId === undefined || !session.project) return undefined;
  if ('notKept' in packed) return packed.notKept;
  const repo = await projectsRepo();
  // A newer session may have started while the files were packed
  const key = keptKey(session.keeperId, session.project, langOf(session));
  if (keepers.get(key) !== session.keepClaim) return 'elsewhere';
  try {
    const save = repo.saveTerminal(session.keeperId, session.project, langOf(session), {
      files: packed.files,
      cwd: session.cwd,
      history: keptHistory(session.history),
    });
    const settled = save.then(
      () => {},
      () => {},
    );
    saving.set(key, settled);
    try {
      await save;
    } finally {
      if (saving.get(key) === settled) saving.delete(key);
    }
    return undefined;
  } catch (err) {
    console.error(
      `[terminal] failed to keep ${session.project} for user ${session.keeperId}:`,
      err,
    );
    return 'failed';
  }
}

export interface SessionView {
  containerId: string;
  history: string[];
  printed: (string | null)[];
  cwd: string;
  lesson?: SessionLesson;
  project?: string;
  projectLang?: ProjectLang;
  // The setup's programs, which the judge spares too when it stops what a
  // script it ran left behind
  keep: string[];
}

function langOf(session: Session): ProjectLang {
  return session.projectLang ?? 'en';
}

// The terminal judge's turn with a session (terminal-tests.service): the
// owner's own, with no command, read or save running in it. The judge holds
// it as they do, so none of them starts while it reads the session and its
// sandbox, and it never reads what one of them is still changing. What the
// student left running is stopped first, the lesson's own programs spared,
// so nothing of theirs runs beside the judge's probes. A stop that may not
// have finished turns the check away, as the probes' secret relies on it.
export async function judgeSession<T>(
  sessionId: string,
  ownerKey: string,
  judge: (session: SessionView) => Promise<T>,
): Promise<T> {
  const session = sessions.get(sessionId);
  if (!session || session.ownerKey !== ownerKey) throw new AppError(404, 'Session not found');
  if (executing.has(sessionId)) {
    throw new AppError(409, 'A command is already running in this session');
  }
  executing.add(sessionId);
  try {
    session.lastActivity = Date.now();
    await Promise.allSettled(tutorReads.get(sessionId) ?? []);
    try {
      await killLeftoversBut(session.containerId, session.keep);
    } catch {
      throw new AppError(500, 'Could not get the terminal ready for the check, please try again');
    }
    return await judge(viewOf(session));
  } finally {
    executing.delete(sessionId);
  }
}

// Read-only snapshot of a session. A mismatched owner returns null (reported
// as "not found" upstream). Reading for a check counts as activity so the
// session isn't GC'd mid-run.
export function getSessionView(sessionId: string, ownerKey: string): SessionView | null {
  const session = sessions.get(sessionId);
  if (!session || session.ownerKey !== ownerKey) return null;
  session.lastActivity = Date.now();
  return viewOf(session);
}

function viewOf(session: Session): SessionView {
  return {
    containerId: session.containerId,
    history: [...session.history],
    printed: [...session.printed],
    cwd: session.cwd,
    lesson: session.lesson && { ...session.lesson },
    project: session.project,
    projectLang: session.projectLang,
    keep: [...session.keep],
  };
}

// The file panel's editor while the student types in it: work the server
// doesn't see, so it says it is there, or the idle GC would take the session
// (and the files the editor is about to save) from under it. A session that
// is gone, or someone else's, is "not found".
export function touchSession(sessionId: string, ownerKey: string): void {
  const session = sessions.get(sessionId);
  if (!session || session.ownerKey !== ownerKey) throw new AppError(404, 'Session not found');
  session.lastActivity = Date.now();
}

export async function destroySession(sessionId: string, ownerKey?: string): Promise<void> {
  const session = sessions.get(sessionId);
  if (!session) return;
  // Internal callers (GC, shutdown) pass no ownerKey; a user may only destroy
  // their own session.
  if (ownerKey !== undefined && session.ownerKey !== ownerKey) return;
  sessions.delete(sessionId);
  if (session.keeperId !== undefined && session.project) {
    const key = keptKey(session.keeperId, session.project, langOf(session));
    if (keepers.get(key) === session.keepClaim) keepers.delete(key);
  }
  try {
    await dockerExec(['rm', '-f', session.containerId], 5000);
  } catch {
    /* container may already be gone, or still starting (createSession removes it then) */
  }
}

export function activeCount(): number {
  return sessions.size;
}

export async function destroyAllSessions(): Promise<void> {
  const ids = [...sessions.keys()];
  await Promise.allSettled(ids.map((id) => destroySession(id)));
  if (gcTimer) {
    clearInterval(gcTimer);
    gcTimer = null;
  }
}
