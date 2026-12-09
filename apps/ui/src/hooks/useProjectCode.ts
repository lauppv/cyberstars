import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Project } from '@cyberstars/shared/projects';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';
import * as projectsService from '../services/projectsService';
import { useCodeSave } from './useCodeSave';

// How often the account gets the code, when it changed since the last save
export const SAVE_EVERY_MS = 5 * 60_000;

// The code stays on this device as it is typed, one file per project and
// language, since each language has its own tests; the English one keeps the
// name it had before the projects were in Romanian
function codeKey(project: Project, lang: ProjectLang): string {
  const key = `cyberstars.project.${project.language}.${project.slug}`;
  return lang === 'ro' ? `${key}.ro` : key;
}

// The id of the student whose code on this device the account doesn't have
// yet, so another account signed in on the same device doesn't take it
function unsavedKey(project: Project, lang: ProjectLang): string {
  return `${codeKey(project, lang)}.unsaved`;
}

// The id of the student who typed or loaded the code on this device, none
// for a guest, so a student never takes another's code as their own
function ownerKey(project: Project, lang: ProjectLang): string {
  return `${codeKey(project, lang)}.owner`;
}

// When the account's code this device last had was saved, so arriving the
// page knows whether the account's code changed elsewhere since
function baseKey(project: Project, lang: ProjectLang): string {
  return `${codeKey(project, lang)}.base`;
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // storage blocked: the code lasts for this visit
  }
}

// Whether this device holds code for the project in `lang` that is this
// student's to keep: typed by them, or as a guest (which their account takes)
export function hasDeviceCode(project: Project, lang: ProjectLang, userId: number | null): boolean {
  if (!read(codeKey(project, lang))) return false;
  const owner = read(ownerKey(project, lang));
  return owner === null || owner === String(userId);
}

// A code project's code, in the language the page shows the project in. Every key goes to this device at once; for a
// signed-in student the account gets it too: every five minutes when it
// changed, and at once when they leave the tab, the page or the project.
// On arrival the code the account holds wins, unless this device has work
// of the same student the account doesn't have yet, which goes up with the
// next save; when the account's code also changed elsewhere since this device
// last had it, the student picks which one to keep.
export function useProjectCode(project: Project, userId: number | null, lang: ProjectLang = 'en') {
  const { t } = useTranslation();
  const [code, setCode] = useState(() => read(codeKey(project, lang)) ?? '');
  const codeRef = useRef(code);
  // The account doesn't have the code on screen yet
  const unsavedRef = useRef(false);
  // The student typed on this visit, maybe while sign-in was still loading
  const editedRef = useRef(false);
  // The last student signed in on this page, since another tab's sign-out and
  // sign-in reach it too
  const lastUserRef = useRef<number | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  // One save at a time, so an older one can't land after a newer one; a save
  // as the student leaves is sent at once, and the server drops an older one
  // of this tab that arrives after it, by its number
  const queueRef = useRef<Promise<unknown>>(Promise.resolve());
  const writerRef = useRef<string>(null);
  const seqRef = useRef(0);
  // The code a save sent as the student leaves carries, while it is on its
  // way: hiding the tab and closing the page come one after the other, and
  // the browser holds only 64 KiB of such saves at once
  const leavingRef = useRef<string>(null);

  const markUnsaved = useCallback(
    (unsaved: boolean) => {
      unsavedRef.current = unsaved;
      write(unsavedKey(project, lang), unsaved && userId !== null ? String(userId) : null);
    },
    [project, lang, userId],
  );

  const send = useCallback(
    async (value: string, keepalive = false) => {
      writerRef.current ??= crypto.randomUUID();
      const writer = { writer: writerRef.current, seq: ++seqRef.current };
      const put = () =>
        projectsService.saveCode(project.language, project.slug, lang, value, writer, keepalive);
      // The page is going: the request leaves now, while it still can
      const run = keepalive ? put() : queueRef.current.then(put);
      queueRef.current = run.catch(() => {});
      const { updatedAt } = await run;
      if (codeRef.current === value) {
        markUnsaved(false);
        write(baseKey(project, lang), updatedAt);
      }
    },
    [project, lang, markUnsaved],
  );

  const codeSave = useCodeSave(send, loadFailed, `${project.language}/${project.slug}`);
  const blockedRef = useRef(codeSave.savedCodeUnknown);
  useEffect(() => {
    blockedRef.current = codeSave.savedCodeUnknown;
  }, [codeSave.savedCodeUnknown]);

  useEffect(() => {
    if (userId === null) return;
    if (lastUserRef.current !== null && lastUserRef.current !== userId) {
      // Another student now: what was typed here is the last one's
      editedRef.current = false;
      unsavedRef.current = false;
    }
    lastUserRef.current = userId;
    // Read once the student is known, since sign-in may still be loading at first
    if (editedRef.current || read(unsavedKey(project, lang)) === String(userId)) markUnsaved(true);
    let live = true;
    projectsService
      .getCode(project.language, project.slug, lang)
      .then(({ code: saved, updatedAt }) => {
        if (!live) return;
        setLoadFailed(false);
        if (saved !== null && updatedAt !== null) {
          const keepDevice =
            saved !== codeRef.current &&
            unsavedRef.current &&
            // The account's code is the one this device's work started from,
            // else it changed elsewhere since and the student picks
            (read(baseKey(project, lang)) === updatedAt ||
              !window.confirm(t('projects.confirmOpenSaved')));
          write(baseKey(project, lang), updatedAt);
          if (keepDevice) return;
          codeRef.current = saved;
          editedRef.current = false;
          setCode(saved);
          write(codeKey(project, lang), saved);
          write(ownerKey(project, lang), String(userId));
          // The device now holds this account's code, so another student's
          // mark on it would claim it for them at their next sign-in
          markUnsaved(false);
        } else if (unsavedRef.current) {
          return;
        } else if (codeRef.current) {
          const owner = read(ownerKey(project, lang));
          if (owner === null || owner === String(userId)) {
            // Code typed before the account kept it, or as a guest
            markUnsaved(true);
          } else {
            // Another student's code: this one starts on an empty editor
            codeRef.current = '';
            setCode('');
          }
        }
      })
      .catch(() => {
        if (live) setLoadFailed(true);
      });
    return () => {
      live = false;
    };
  }, [project, lang, userId, loadAttempt, markUnsaved, t]);

  // Sends the code when the account doesn't have it yet. Not while the
  // account's code is unknown: Save asks before replacing it.
  const flushRef = useRef((_keepalive: boolean) => {});
  useEffect(() => {
    flushRef.current = (keepalive: boolean) => {
      if (userId === null || !unsavedRef.current || blockedRef.current) return;
      const value = codeRef.current;
      if (keepalive && leavingRef.current === value) return;
      if (keepalive) leavingRef.current = value;
      send(value, keepalive)
        .catch(() => {})
        .finally(() => {
          if (leavingRef.current === value) leavingRef.current = null;
        });
    };
  });

  useEffect(() => {
    if (userId === null) return;
    const timer = setInterval(() => {
      if (!document.hidden) flushRef.current(false);
    }, SAVE_EVERY_MS);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushRef.current(true);
    };
    const onPageHide = () => flushRef.current(true);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
    };
  }, [userId]);

  // Leaving the project within the app
  useEffect(() => () => flushRef.current(true), []);

  const change = useCallback(
    (value: string) => {
      codeRef.current = value;
      editedRef.current = true;
      setCode(value);
      write(codeKey(project, lang), value);
      write(ownerKey(project, lang), userId !== null ? String(userId) : null);
      if (userId !== null) markUnsaved(true);
    },
    [project, lang, userId, markUnsaved],
  );

  return {
    code,
    change,
    save: () => codeSave.save(codeRef.current),
    saved: codeSave.saved,
    saveError: codeSave.error,
    loadFailed,
    retryLoad: () => setLoadAttempt((n) => n + 1),
  };
}
