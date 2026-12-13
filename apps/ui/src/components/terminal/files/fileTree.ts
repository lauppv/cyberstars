import type { TerminalFileEntry } from '@cyberstars/shared/terminal';

// The file panel's list as a tree (#700): folders first, then the rest, by
// name, the way the web lessons' file tree shows a site.

export interface FileNode {
  name: string;
  path: string;
  kind: TerminalFileEntry['kind'];
  children: FileNode[];
}

export function buildFileTree(entries: TerminalFileEntry[]): FileNode[] {
  const root: FileNode = { name: '', path: '', kind: 'folder', children: [] };
  const byPath = new Map<string, FileNode>([['', root]]);
  // A folder the list left out (cut) still holds what is listed inside it
  const folder = (path: string): FileNode => {
    const known = byPath.get(path);
    if (known) return known;
    const cut = path.lastIndexOf('/');
    const node: FileNode = { name: path.slice(cut + 1), path, kind: 'folder', children: [] };
    folder(cut < 0 ? '' : path.slice(0, cut)).children.push(node);
    byPath.set(path, node);
    return node;
  };
  for (const entry of entries) {
    if (entry.kind === 'folder') {
      folder(entry.path);
      continue;
    }
    const cut = entry.path.lastIndexOf('/');
    folder(cut < 0 ? '' : entry.path.slice(0, cut)).children.push({
      name: entry.path.slice(cut + 1),
      path: entry.path,
      kind: entry.kind,
      children: [],
    });
  }
  const sort = (node: FileNode) => {
    node.children.sort(
      (a, b) =>
        Number(b.kind === 'folder') - Number(a.kind === 'folder') ||
        (a.name < b.name ? -1 : a.name > b.name ? 1 : 0),
    );
    node.children.forEach(sort);
  };
  sort(root);
  return root.children;
}

// The code editor's highlighting for a file, by its extension; plain text else
const LANGUAGES: Record<string, string> = {
  py: 'python',
  c: 'c',
  h: 'c',
  cpp: 'cpp',
  java: 'java',
  html: 'html',
  htm: 'html',
  css: 'css',
  js: 'javascript',
  mjs: 'javascript',
  json: 'json',
};

export function editorLanguage(path: string): string {
  const name = path.slice(path.lastIndexOf('/') + 1);
  const dot = name.lastIndexOf('.');
  return dot > 0 ? (LANGUAGES[name.slice(dot + 1).toLowerCase()] ?? 'text') : 'text';
}
