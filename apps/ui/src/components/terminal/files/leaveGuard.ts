import i18next from 'i18next';

// The file the panel holds unsaved changes in, while it does. Leaving the
// lesson or the project, or Reset, starts another session and drops them, so
// the moves that do so ask first through `confirmLeave`. The router can't
// block a move (BrowserRouter has no blocker), so a link's click is asked
// about before the router sees it (`useOpenFile`), and the buttons that move
// on or start over ask themselves.
let unsaved: string | null = null;

export function holdUnsaved(path: string | null): void {
  unsaved = path;
}

// Whether to go on: nothing unsaved, or the student agrees to lose it
export function confirmLeave(): boolean {
  return unsaved === null || window.confirm(i18next.t('terminalFiles.discard', { name: unsaved }));
}

// A click that leaves for another page of the app, as a router link does it:
// the main button, no key held, a link of this site to another address, in
// this tab
export function leavesPage(e: MouseEvent): boolean {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return false;
  }
  const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!(link instanceof HTMLAnchorElement)) return false;
  if (link.target && link.target !== '_self') return false;
  if (link.hasAttribute('download')) return false;
  const to = new URL(link.href, window.location.href);
  if (to.origin !== window.location.origin) return false;
  return to.pathname !== window.location.pathname || to.search !== window.location.search;
}
