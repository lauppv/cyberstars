// What to do when a file of the app's own code can't be fetched: a deploy going
// on, one that has replaced the files an open tab still asks for, or a
// connection that dropped.

const RELOADED_KEY = 'cyberstars.chunkReload';
const ONCE_EVERY_MS = 60_000;

// Failures the code that asked for the file deals with itself
const handled = new WeakSet<object>();

/**
 * Starts the page over: nginx's maintenance page, or the new build. Once a
 * minute at most, so a file that's really gone can't spin the page. Says
 * whether the page is being left.
 */
export function startOver(): boolean {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RELOADED_KEY)) < ONCE_EVERY_MS) return false;
    sessionStorage.setItem(RELOADED_KEY, String(Date.now()));
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

/**
 * Fetches code whose failure the caller shows in place, with no reload: for
 * what opens beside work the student hasn't saved.
 */
export async function loadInPlace<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load();
  } catch (err) {
    if (typeof err === 'object' && err !== null) handled.add(err);
    throw err;
  }
}

/** Starts the page over when any other file of it can't be fetched. */
export function startOverOnMissingCode(): void {
  window.addEventListener('vite:preloadError', (event) => {
    // Vite tells about the failure just before it throws it, so whoever asked
    // for the file gets to take it first
    setTimeout(() => {
      if (!handled.has(event.payload)) startOver();
    });
  });
}
