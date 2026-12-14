import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const dockerfile = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8');
const { workspaces } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')) as {
  workspaces: string[];
};

// Every folder the workspaces' globs ("apps/*") match that holds a package.json
const workspaceDirs = workspaces.flatMap((glob) => {
  if (!glob.endsWith('/*')) throw new Error(`Only "<folder>/*" workspaces are read here: ${glob}`);
  const parent = glob.slice(0, -2);
  return fs
    .readdirSync(path.join(root, parent), { withFileTypes: true })
    .filter(
      (d) => d.isDirectory() && fs.existsSync(path.join(root, parent, d.name, 'package.json')),
    )
    .map((d) => `${parent}/${d.name}`);
});

describe('Dockerfile', () => {
  // Without a workspace's manifest npm ci still succeeds but leaves the package
  // out, and the image's build fails much later; CI never builds that image
  it("copies every workspace's package.json before npm ci", () => {
    const beforeInstall = dockerfile.slice(0, dockerfile.indexOf('RUN npm ci'));
    expect(workspaceDirs.length).toBeGreaterThan(0);
    for (const dir of workspaceDirs) {
      expect(beforeInstall, dir).toContain(`COPY ${dir}/package.json ./${dir}/`);
    }
  });
});
