// The Git course's picture of a repository (#699): what the folder the student
// is in holds, read in their sandbox, as them, after every command. It runs
// apart from the command, so it never shows in the session's history, and it
// changes nothing: no lock taken, the index not refreshed. The repository is
// the student's, so everything in it is untrusted: the student's own settings
// that could slow a read down are turned off, the read has its own short time
// limit, and the names, messages and paths are cut, like their number.
import {
  GIT_VIEW_LIMITS as LIMITS,
  type GitCommit,
  type GitFile,
  type GitLabel,
  type GitRepo,
  type GitRepoView,
  type GitTrackedFile,
} from '@cyberstars/shared/terminal';
import { dockerExec } from '@cyberstars-framework/sandbox/docker';

const HOME = '/home/student';

// Seconds the read may take in the sandbox; a few hundredths are usual
const READ_SECONDS = 3;

// Bytes a line of a name or a path keeps before the server cuts it to the
// limits; far past them, so a cut one still shows as cut
const LINE_BYTES = 400;
// Records of `git status` read, two for a rename: enough to know there are
// more than the files shown
const STATUS_RECORDS = 4 * LIMITS.files;
// Paths of unpushed files read: past the files shown, since they may be others
const UNPUSHED_PATHS = 20 * LIMITS.files;

// The read, run as `bash -s -- <folder>`. Its answer is records ended by NUL,
// first `none` or `repo`, then sections, each opened by a record of its name
// after \1, which no name can start with (git refuses control characters in a
// ref, a commit's first line has no NUL). `status` is last, since a path may
// start with anything.
//
// core.fsmonitor would run a program of the student's choosing on every
// `status` (`sleep 30` hangs it); core.untrackedCache would write to .git;
// log.showSignature would call gpg. GIT_OPTIONAL_LOCKS=0 keeps `status` from
// refreshing the index. Each git is quiet on errors: a part that fails is
// left empty, never the whole read.
export const READ_SCRIPT = String.raw`cd -- "$1" 2>/dev/null || { printf none; exit 0; }
export GIT_OPTIONAL_LOCKS=0 GIT_TERMINAL_PROMPT=0
g() { command git -c core.fsmonitor=false -c core.untrackedCache=false -c log.showSignature=false -c core.quotePath=false "$@" 2>/dev/null; }
work=$(g rev-parse --is-inside-work-tree) || { printf none; exit 0; }
labels() { g for-each-ref --count=${2 * LIMITS.labels + 1} --format='%(objectname) %(*objectname) %(refname)' "$@" | cut -c1-${LINE_BYTES}; printf '\0'; }
commits() { n=$1; shift; g log --date-order -z --max-count=$n --format='%H %P%n%<(${LIMITS.subject + 8},trunc)%s' "$@"; printf '\0'; }
printf 'repo\0\1head\0%s\0%s\0' "$(g symbolic-ref -q HEAD | cut -c1-${LINE_BYTES})" "$(g rev-parse -q --verify HEAD)"
printf '\1labels\0'; labels refs/heads refs/tags refs/remotes
head=; g rev-parse -q --verify HEAD >/dev/null && head=HEAD
printf '\1commits\0'; commits ${LIMITS.commits + 1} --branches --tags --remotes $head
printf '\1stashes\0%s\0' "$(g rev-list --walk-reflogs --count refs/stash || echo 0)"
remote=$(g remote | head -n 1); g remote | grep -qx origin && remote=origin
# A remote's own folder is read from where git reads it: the working
# folder's top, or the repository's for a bare one (also from inside .git)
top=$(g rev-parse --show-toplevel) || {
  top=$(g rev-parse --absolute-git-dir)
  [ "$(g rev-parse --is-bare-repository)" = true ] || top=$(dirname -- "$top")
}
# Runs "$@" in the remote's folder, on its repository; nothing if it has none
at_remote() {
  (
    cd -- "$top" && cd -- "$(g remote get-url "$remote" | sed 's|^file://||')" 2>/dev/null || exit 0
    GIT_DIR=.; [ -d .git ] && GIT_DIR=.git
    export GIT_DIR
    g rev-parse -q --git-dir >/dev/null || exit 0
    "$@"
  )
}
remote_view() {
  printf '\1remote\0%s\0' "$(printf %s "$remote" | cut -c1-${LINE_BYTES})"
  printf '\1remoteLabels\0'; labels refs/heads refs/tags
  printf '\1remoteCommits\0'; commits ${LIMITS.remoteCommits + 1} --branches --tags
}
remote_branches() { g for-each-ref --format='^%(objectname)' refs/heads; }
remote_objects() { cd -- "$(g rev-parse --git-path objects)" && pwd; }
[ -z "$remote" ] || at_remote remote_view
# The commits of HEAD that no branch of the remote holds, as this repository
# last saw them. A remote just added was never seen, so its own branches are
# read, with its objects: they may be commits this repository doesn't have
unpushed() {
  if [ -n "$(g for-each-ref --count=1 "refs/remotes/$remote/")" ]; then
    g rev-list HEAD --not --remotes="$remote"
  else
    { echo HEAD; at_remote remote_branches; } |
      GIT_ALTERNATE_OBJECT_DIRECTORIES=$(at_remote remote_objects) g rev-list --stdin
  fi
}
# A path may hold any character but NUL, so each gets a space before it, or one
# starting with \1 would open a section
paths() { head -z -n $1 | cut -z -c1-${LINE_BYTES} | sed -z 's/^/ /'; }
if [ "$work" = true ]; then
  printf '\1top\0%s\0' "$(printf %s "$top" | cut -c1-${LINE_BYTES})"
  printf '\1tracked\0'; g -C "$top" ls-files -z --deduplicate | paths ${LIMITS.files + 1}
  if [ -n "$remote" ]; then
    # What only this repository has: the files its unpushed commits changed. A
    # merge counts for the files it changed from each of its sides, not for
    # those it brought in from one
    printf '\1unpushed\0'
    unpushed |
      g diff-tree --stdin --root -r -c --name-only --no-renames --no-commit-id -z |
      sort -zu | paths ${UNPUSHED_PATHS}
  fi
  printf '\1status\0'
  g status --porcelain=v2 -z --untracked-files=normal --ignore-submodules=all | head -z -n ${STATUS_RECORDS} | cut -z -c1-${LINE_BYTES}
fi
exit 0
`;

export async function readGitState(containerId: string, cwd: string): Promise<GitRepoView> {
  try {
    const raw = await dockerExec(
      [
        'exec',
        '-i',
        containerId,
        'timeout',
        '-s',
        'KILL',
        String(READ_SECONDS),
        'bash',
        '-s',
        '--',
        cwd,
      ],
      (READ_SECONDS + 2) * 1000,
      READ_SCRIPT,
    );
    return parseGitState(raw);
  } catch {
    return { kind: 'unreadable' };
  }
}

function cut(text: string, max: number): string {
  const chars = [...text];
  return chars.length > max ? chars.slice(0, max - 1).join('') + '…' : text;
}

const ID = /^[0-9a-f]{40,64}$/;

function readLabels(block: string, remote: boolean): { labels: GitLabel[]; cut: boolean } {
  const labels: GitLabel[] = [];
  for (const line of block.split('\n')) {
    const m = /^([0-9a-f]{40,64}) ([0-9a-f]{40,64})? (refs\/.+)$/.exec(line);
    if (!m) continue;
    const ref = m[3];
    const commit = m[2] ?? m[1];
    if (ref.startsWith('refs/heads/')) {
      labels.push({ name: cut(ref.slice(11), LIMITS.name), kind: 'branch', commit });
    } else if (ref.startsWith('refs/tags/')) {
      labels.push({ name: cut(ref.slice(10), LIMITS.name), kind: 'tag', commit });
    } else if (!remote && ref.startsWith('refs/remotes/') && !ref.endsWith('/HEAD')) {
      labels.push({ name: cut(ref.slice(13), LIMITS.name), kind: 'remote', commit });
    }
  }
  return { labels: labels.slice(0, LIMITS.labels), cut: labels.length > LIMITS.labels };
}

function readCommits(records: string[], max: number): { commits: GitCommit[]; cut: boolean } {
  const commits: GitCommit[] = [];
  for (const record of records) {
    const m = /^\n?([0-9a-f]{40,64})((?: [0-9a-f]{40,64})*) ?\n([^]*)$/.exec(record);
    if (!m) continue;
    commits.push({
      id: m[1],
      parents: m[2].trim() ? m[2].trim().split(' ') : [],
      subject: cut(m[3].trimEnd(), LIMITS.subject),
    });
  }
  return { commits: commits.slice(0, max), cut: commits.length > max };
}

const CHANGES: Record<string, GitFile['change']> = {
  A: 'added',
  M: 'modified',
  D: 'deleted',
  R: 'renamed',
  C: 'added',
  T: 'typechange',
};

// `git status --porcelain=v2 -z`: a changed entry is `1 XY` and seven fields
// before its path, a rename `2 XY` and eight (its old path the next record),
// a conflict `u XY` and nine, a new file `? path`. X is the staged change, Y
// the one in the working folder, `.` for none.
function readStatus(records: string[]): { staged: GitFile[]; changed: GitFile[]; cut: boolean } {
  const staged: GitFile[] = [];
  const changed: GitFile[] = [];
  const pathAfter = (record: string, fields: number) =>
    cut(record.split(' ').slice(fields).join(' '), LIMITS.path);
  for (let i = 0; i < records.length; i++) {
    const record = records[i];
    const type = record[0];
    const x = record[2];
    const y = record[3];
    if (type === '?') {
      changed.push({ path: cut(record.slice(2), LIMITS.path), change: 'untracked' });
    } else if (type === 'u') {
      changed.push({ path: pathAfter(record, 10), change: 'conflict' });
    } else if (type === '1' || type === '2') {
      const path = pathAfter(record, type === '1' ? 8 : 9);
      if (type === '2') i++;
      if (x !== '.' && CHANGES[x]) staged.push({ path, change: CHANGES[x] });
      if (y !== '.' && CHANGES[y]) changed.push({ path, change: CHANGES[y] });
    }
  }
  return {
    staged: staged.slice(0, LIMITS.files),
    changed: changed.slice(0, LIMITS.files),
    cut:
      staged.length > LIMITS.files ||
      changed.length > LIMITS.files ||
      records.filter(Boolean).length >= STATUS_RECORDS,
  };
}

function readTracked(
  paths: string[],
  unpushed: string[] | undefined,
): { tracked: GitTrackedFile[]; cut: boolean } {
  const named = (records: string[]) => records.filter(Boolean).map((r) => r.slice(1));
  const files = named(paths);
  const own = unpushed && new Set(named(unpushed));
  return {
    tracked: files.slice(0, LIMITS.files).map((path) => ({
      path: cut(path, LIMITS.path),
      ...(own && { pushed: !own.has(path) }),
    })),
    cut: files.length > LIMITS.files,
  };
}

export function parseGitState(raw: string): GitRepoView {
  const records = raw.split('\0');
  if (records[0] !== 'repo') return { kind: 'none' };
  const sections = new Map<string, string[]>();
  let current: string[] | null = null;
  for (const record of records.slice(1)) {
    // Everything after `status` is its own, whatever it starts with
    if (record.startsWith('\x01') && !sections.has('status')) {
      current = [];
      sections.set(record.slice(1), current);
    } else if (current) {
      // Empty ones too: a detached HEAD has no branch record's text
      current.push(record);
    }
  }
  const [symbolic = '', headId = ''] = sections.get('head') ?? [];
  const labels = readLabels((sections.get('labels') ?? []).join('\n'), false);
  const commits = readCommits(sections.get('commits') ?? [], LIMITS.commits);
  const status = readStatus(sections.get('status') ?? []);
  const repo: GitRepo = {
    kind: 'repo',
    head: {
      ...(symbolic.startsWith('refs/heads/') && {
        branch: cut(symbolic.trim().slice(11), LIMITS.name),
      }),
      ...(ID.test(headId.trim()) && { commit: headId.trim() }),
    },
    commits: commits.commits,
    labels: labels.labels,
    staged: status.staged,
    changed: status.changed,
    stashes: Number.parseInt(sections.get('stashes')?.[0] ?? '0', 10) || 0,
  };
  const paths = sections.get('tracked');
  const tracked = paths && readTracked(paths, sections.get('unpushed'));
  if (tracked) repo.tracked = tracked.tracked;
  const top = sections.get('top')?.[0];
  if (top === HOME) repo.root = '';
  else if (top?.startsWith(`${HOME}/`)) repo.root = top.slice(HOME.length + 1);
  const remoteName = sections.get('remote')?.[0];
  if (remoteName !== undefined) {
    const remoteLabels = readLabels((sections.get('remoteLabels') ?? []).join('\n'), true);
    const remoteCommits = readCommits(sections.get('remoteCommits') ?? [], LIMITS.remoteCommits);
    repo.remote = {
      name: cut(remoteName, LIMITS.name),
      commits: remoteCommits.commits,
      labels: remoteLabels.labels,
      ...((remoteCommits.cut || remoteLabels.cut) && { cut: true }),
    };
  }
  const filesCut = status.cut || !!tracked?.cut;
  if (commits.cut || labels.cut || filesCut) {
    repo.cut = {
      ...(commits.cut && { commits: true }),
      ...(labels.cut && { labels: true }),
      ...(filesCut && { files: true }),
    };
  }
  return repo;
}
