import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { execFileSync, execSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { GIT_VIEW_LIMITS } from '@cyberstars/shared/terminal';
import { READ_SCRIPT, parseGitState } from './git-state.js';

// The read runs here as it does in the sandbox: bash and git on a folder
let home: string;
const env = {
  ...process.env,
  GIT_AUTHOR_NAME: 'S',
  GIT_AUTHOR_EMAIL: 's@x',
  GIT_COMMITTER_NAME: 'S',
  GIT_COMMITTER_EMAIL: 's@x',
  GIT_CONFIG_GLOBAL: '/dev/null',
};

function sh(script: string, cwd = home): string {
  return execSync(script, { cwd, env, shell: '/bin/bash', encoding: 'utf-8' });
}

function read(folder = path.join(home, 'r')) {
  const started = Date.now();
  const raw = execFileSync('timeout', ['-s', 'KILL', '3', 'bash', '-s', '--', folder], {
    input: READ_SCRIPT,
    env,
    encoding: 'utf-8',
  });
  return { view: parseGitState(raw.trim()), ms: Date.now() - started };
}

beforeEach(() => {
  home = fs.mkdtempSync(path.join(os.tmpdir(), 'git-state-'));
  sh('git init -q -b main r');
});

afterEach(() => {
  fs.rmSync(home, { recursive: true, force: true });
});

describe('reading a repository', () => {
  it('says so for a folder outside any repository', () => {
    expect(read(home).view).toEqual({ kind: 'none' });
    expect(read(path.join(home, 'gone')).view).toEqual({ kind: 'none' });
  });

  it('reads a repository before its first commit', () => {
    expect(read().view).toEqual({
      kind: 'repo',
      head: { branch: 'main' },
      commits: [],
      labels: [],
      staged: [],
      changed: [],
      stashes: 0,
    });
  });

  it('reads commits, merges, branches, tags and HEAD', () => {
    sh(
      `cd r && echo 1 > a && git add a && git commit -qm first &&
       git switch -qc idea && echo 2 > b && git add b && git commit -qm idea &&
       git switch -q main && echo 3 >> a && git commit -qam second &&
       git merge -q --no-edit idea && git tag -a v1 -m v1 && git tag light`,
    );
    const { view } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    expect(view.commits.map((c) => c.subject)).toEqual([
      "Merge branch 'idea'",
      'second',
      'idea',
      'first',
    ]);
    expect(view.commits[0].parents).toHaveLength(2);
    expect(view.commits[3].parents).toEqual([]);
    const merge = view.commits[0].id;
    expect(view.head).toEqual({ branch: 'main', commit: merge });
    expect(view.labels).toEqual([
      { name: 'idea', kind: 'branch', commit: view.commits[2].id },
      { name: 'main', kind: 'branch', commit: merge },
      // An annotated tag is shown on its commit, not on the tag object
      { name: 'light', kind: 'tag', commit: merge },
      { name: 'v1', kind: 'tag', commit: merge },
    ]);
  });

  it('reads a detached HEAD', () => {
    sh('cd r && git commit -q --allow-empty -m one && git commit -q --allow-empty -m two');
    sh('cd r && git checkout -q HEAD~1');
    const { view } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    expect(view.head).toEqual({ commit: view.commits[1].id });
  });

  it('puts each change in its place: staged, changed, new, in conflict', () => {
    sh(
      `cd r && printf 'a\\n' > f && echo x > old && git add . && git commit -qm one &&
       git switch -qc other && printf 'b\\n' > f && git commit -qam other && git switch -q main &&
       printf 'c\\n' > f && git commit -qam main && (git merge other >/dev/null || true) &&
       echo s > staged && git add staged && git mv old "new name" && echo n > untracked`,
    );
    const { view } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    expect(view.staged).toEqual([
      { path: 'new name', change: 'renamed' },
      { path: 'staged', change: 'added' },
    ]);
    expect(view.changed).toEqual([
      { path: 'f', change: 'conflict' },
      { path: 'untracked', change: 'untracked' },
    ]);
  });

  it('counts stashes, and leaves their commits out of the picture', () => {
    sh('cd r && echo 1 > a && git add a && git commit -qm one');
    sh('cd r && echo 2 > a && git stash -q && echo 3 > a && git stash -q');
    const { view } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    expect(view.stashes).toBe(2);
    expect(view.commits.map((c) => c.subject)).toEqual(['one']);
    expect(view.changed).toEqual([]);
  });

  it('reads what the remote holds, apart from the student’s picture of it', () => {
    sh('git init -q --bare -b main origin.git');
    sh(
      `cd r && git remote add origin ../origin.git && git commit -q --allow-empty -m one &&
       git push -q origin main && git commit -q --allow-empty -m two`,
    );
    // A teammate pushes; the student hasn't fetched yet
    sh(
      `git clone -q origin.git mate 2>/dev/null && cd mate && git commit -q --allow-empty -m mate &&
       git push -q origin main`,
    );
    const { view } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    const one = view.commits.find((c) => c.subject === 'one')!.id;
    expect(view.labels).toContainEqual({ name: 'origin/main', kind: 'remote', commit: one });
    expect(view.remote?.name).toBe('origin');
    expect(view.remote?.commits.map((c) => c.subject)).toEqual(['mate', 'one']);
    expect(view.remote?.labels).toEqual([
      { name: 'main', kind: 'branch', commit: view.remote?.commits[0].id },
    ]);
    // From inside .git the remote is still found where git finds it
    const inside = read(path.join(home, 'r/.git')).view;
    expect(inside.kind === 'repo' && inside.remote?.commits).toHaveLength(2);
  });

  it('changes nothing in the repository it reads', () => {
    sh('cd r && echo 1 > a && git add a && git commit -qm one && echo 2 > a && touch a');
    const before = fs.statSync(path.join(home, 'r/.git/index')).mtimeMs;
    read();
    expect(fs.statSync(path.join(home, 'r/.git/index')).mtimeMs).toBe(before);
    expect(fs.existsSync(path.join(home, 'r/.git/index.lock'))).toBe(false);
  });

  it('isn’t slowed by the student’s own settings', () => {
    sh("cd r && echo 1 > a && git config core.fsmonitor 'sleep 30'");
    const { view, ms } = read();
    expect(ms).toBeLessThan(2500);
    expect(view.kind === 'repo' && view.changed).toEqual([{ path: 'a', change: 'untracked' }]);
  });

  it('caps a big repository and long names, and says what it left out', () => {
    // 1,000 commits, made at once
    const stream = Array.from(
      { length: 1000 },
      (_, i) =>
        `commit refs/heads/main\ncommitter S <s@x> ${i + 1} +0000\ndata <<EOM\nc${i + 1}\nEOM\n`,
    ).join('\n');
    execSync('git fast-import --quiet', { cwd: path.join(home, 'r'), input: stream, env });
    const long = `a/${'b'.repeat(250)}/${'c'.repeat(250)}`;
    sh(
      `cd r && git checkout -q main && git branch '${long}' &&
       for i in $(seq 120); do git tag t$i; done &&
       git commit -q --allow-empty -m "$(head -c 5000 /dev/zero | tr '\\0' m)" &&
       for i in $(seq 70); do echo $i > f$i; done && git add f1 f2 &&
       for i in $(seq 30); do mkdir d$i && touch d$i/x; done`,
    );
    const { view, ms } = read();
    if (view.kind !== 'repo') throw new Error(view.kind);
    expect(ms).toBeLessThan(2500);
    expect(view.commits).toHaveLength(GIT_VIEW_LIMITS.commits);
    expect(view.commits[0].subject).toHaveLength(GIT_VIEW_LIMITS.subject);
    expect(view.commits[0].subject.endsWith('…')).toBe(true);
    expect(view.labels).toHaveLength(GIT_VIEW_LIMITS.labels);
    expect(view.labels[0].name).toHaveLength(GIT_VIEW_LIMITS.name);
    expect(view.changed).toHaveLength(GIT_VIEW_LIMITS.files);
    expect(view.cut).toEqual({ commits: true, labels: true, files: true });
  });
});

describe('parseGitState', () => {
  it('keeps what a name or a message says as text', () => {
    const id = 'a'.repeat(40);
    const raw = [
      'repo',
      '\x01head',
      'refs/heads/<img src=x onerror=alert(1)>',
      id,
      '\x01labels',
      `${id}  refs/heads/<img src=x onerror=alert(1)>\n`,
      '\x01commits',
      `${id} \n<script>alert(1)</script>`,
      '',
      '\x01stashes',
      '0',
    ].join('\0');
    expect(parseGitState(raw)).toMatchObject({
      head: { branch: '<img src=x onerror=alert(1)>' },
      labels: [{ name: '<img src=x onerror=alert(1)>' }],
      commits: [{ subject: '<script>alert(1)</script>' }],
    });
  });

  it('takes a path that looks like a section as a path', () => {
    const id = 'a'.repeat(40);
    // A rename's old path is a record of its own
    const renamed = `2 R. N... 100644 100644 100644 ${id} ${id} R100 new`;
    const raw = ['repo', '\x01status', renamed, '\x01labels', '? x'].join('\0');
    expect(parseGitState(raw)).toMatchObject({
      labels: [],
      staged: [{ path: 'new', change: 'renamed' }],
      changed: [{ path: 'x', change: 'untracked' }],
    });
  });
});
