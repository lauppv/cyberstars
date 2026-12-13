// Where the site is served from. On cyberstars.app that's the top of the
// domain, so both helpers change nothing. A pull request's preview on GitHub
// Pages sits in a folder (/cyberstars/pr-preview/pr-12/), which every address
// the app builds by hand has to start with. The build's pre-render runs in
// Node, where there is no import.meta.env.
const BASE = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');

// A path of the site's own files or pages, with the folder in front
export function withBase(path: string): string {
  return BASE + path;
}

// The browser's address without the folder, as the routes know it
export function appPath(pathname: string): string {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  return pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname;
}
