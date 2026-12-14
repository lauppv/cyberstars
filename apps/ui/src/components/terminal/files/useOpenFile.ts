import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type {
  TerminalFileRead,
  TerminalFileSave,
  TerminalFilesView,
} from '@cyberstars/shared/terminal';
import { confirmLeave, holdUnsaved, leavesPage } from './leaveGuard';

// The file open in the file panel's editor (#700), kept in step with the
// sandbox. The list that comes after every command and save gives each file's
// version: when the open file's differs, a command changed it, so it is read
// again. Without unsaved changes the editor just shows the new text; with
// them, the student picks a version. A save names the version the editor
// started from, so the server never writes over a change the editor hasn't
// shown.

export type ReadFile = (path: string) => Promise<TerminalFileRead | null>;
export type SaveFile = (
  path: string,
  content: string,
  expected: string | null,
) => Promise<TerminalFileSave | null>;

export interface OpenedFile {
  path: string;
  // Its text as the sandbox last had it, lines ending in \n as in the editor
  base: string;
  // Its version there, null once it is gone
  version: string | null;
  // The line ends it had, written back on a save
  eol: '\n' | '\r\n';
}

// `changed`: a command changed the file while the editor held unsaved changes;
// `lost`: it was removed, or is now one the editor can't show
export type FileNotice =
  | { kind: 'changed'; content: string; version: string; eol: '\n' | '\r\n' }
  | {
      kind: 'lost';
      reason: 'gone' | 'tooBig' | 'binary' | 'cannotOpen';
      version: string | null;
    };

// A line for the student: an i18n key with the file it is about, or the
// server's own words
export type FileMessage = { key: string; path: string } | { text: string };

const lf = (text: string) => text.replace(/\r\n/g, '\n');
const eolOf = (text: string): '\n' | '\r\n' => (text.includes('\r\n') ? '\r\n' : '\n');
const failure = (err: unknown): FileMessage => ({
  text: err instanceof Error ? err.message : String(err),
});

// `guard` names the panel to the leave guard, so its Reset or a playground's
// close asks only about its own file
export function useOpenFile(
  files: TerminalFilesView | undefined,
  read: ReadFile,
  save: SaveFile,
  guard?: string,
) {
  const ownGuard = useId();
  const holder = guard ?? ownGuard;
  const [opened, setOpened] = useState<OpenedFile | null>(null);
  const [draft, setDraft] = useState('');
  const [notice, setNotice] = useState<FileNotice | null>(null);
  const [message, setMessage] = useState<FileMessage | null>(null);
  // The file being opened, and whether a save is on its way
  const [opening, setOpening] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // The newest of each, for answers that arrive later
  const openedRef = useRef(opened);
  const draftRef = useRef(draft);
  const savingRef = useRef(false);
  const filesRef = useRef(files);
  const openSeq = useRef(0);
  const refreshSeq = useRef(0);
  useEffect(() => {
    openedRef.current = opened;
    draftRef.current = draft;
    filesRef.current = files;
  }, [opened, draft, files]);

  const edit = useCallback((text: string) => {
    draftRef.current = text;
    setDraft(text);
  }, []);

  // The version the list gives a path, if it lists it
  const listedVersion = useCallback((path: string): string | null => {
    const listed = filesRef.current;
    if (listed?.kind !== 'files') return null;
    return listed.entries.find((e) => e.path === path)?.version ?? null;
  }, []);

  const dirty = opened !== null && draft !== opened.base;

  const show = useCallback((path: string, content: string, version: string) => {
    const next = { path, base: lf(content), version, eol: eolOf(content) };
    openedRef.current = next;
    draftRef.current = next.base;
    setOpened(next);
    setDraft(next.base);
    setNotice(null);
  }, []);

  const close = useCallback(() => {
    openSeq.current++;
    refreshSeq.current++;
    openedRef.current = null;
    setOpened(null);
    setDraft('');
    setNotice(null);
    setOpening(null);
  }, []);

  const open = useCallback(
    async (path: string) => {
      const seq = ++openSeq.current;
      setOpening(path);
      setMessage(null);
      let result: TerminalFileRead | null;
      try {
        result = await read(path);
      } catch (err) {
        if (seq === openSeq.current) {
          setOpening(null);
          setMessage(failure(err));
        }
        return;
      }
      if (seq !== openSeq.current) return;
      setOpening(null);
      if (!result) return;
      if (result.kind === 'text') {
        refreshSeq.current++;
        show(path, result.content, result.version);
      } else {
        setMessage({ key: `terminalFiles.cantOpen.${result.kind}`, path });
      }
    },
    [read, show],
  );

  // The open file as the sandbox has it now. `listed` is its version in the
  // list, for a file the editor can't show any more.
  const refresh = useCallback(
    async (path: string, listed: string | null) => {
      const seq = ++refreshSeq.current;
      let result: TerminalFileRead | null;
      try {
        result = await read(path);
      } catch {
        // The next list tries again
        return;
      }
      if (!result || seq !== refreshSeq.current || openedRef.current?.path !== path) return;
      const current = openedRef.current;
      const unsaved = draftRef.current !== current.base;
      if (result.kind === 'text') {
        const theirs = lf(result.content);
        if (!unsaved) {
          show(path, result.content, result.version);
        } else if (theirs === draftRef.current) {
          // The command wrote what the editor holds: nothing to choose
          const next = { ...current, base: theirs, version: result.version };
          openedRef.current = next;
          setOpened(next);
          setNotice(null);
        } else {
          setNotice({
            kind: 'changed',
            content: theirs,
            version: result.version,
            eol: eolOf(result.content),
          });
        }
        return;
      }
      const version = result.kind === 'gone' ? null : listed;
      if (!unsaved) {
        close();
        setMessage({
          key:
            result.kind === 'gone'
              ? 'terminalFiles.removed'
              : `terminalFiles.cantOpen.${result.kind}`,
          path,
        });
      } else {
        const next = { ...current, version };
        openedRef.current = next;
        setOpened(next);
        setNotice({ kind: 'lost', reason: result.kind, version });
      }
    },
    [read, show, close],
  );

  // Every list: is the open file still the version the editor knows?
  useEffect(() => {
    const current = openedRef.current;
    // A save on its way brings its own version with the list
    if (!current || savingRef.current || files?.kind !== 'files') return;
    const entry = files.entries.find((e) => e.path === current.path);
    const listed = entry?.kind === 'file' ? entry.version : null;
    if (listed === current.version) return;
    void refresh(current.path, entry ? entry.version : null);
  }, [files, refresh]);

  const write = useCallback(
    async (text: string, expected: string | null) => {
      const current = openedRef.current;
      if (!current || savingRef.current) return;
      const { path } = current;
      savingRef.current = true;
      setSaving(true);
      setMessage(null);
      try {
        const content = current.eol === '\n' ? text : text.replace(/\n/g, '\r\n');
        const result = await save(path, content, expected);
        if (!result || openedRef.current?.path !== path) return;
        if (result.saved) {
          const next = { ...openedRef.current, base: text, version: result.version };
          openedRef.current = next;
          setOpened(next);
          setNotice(null);
        } else if (result.reason === 'changed') {
          savingRef.current = false;
          await refresh(path, listedVersion(path));
        } else {
          setMessage({ key: `terminalFiles.notSaved.${result.reason}`, path });
        }
      } catch (err) {
        setMessage(failure(err));
      } finally {
        savingRef.current = false;
        setSaving(false);
      }
    },
    [save, refresh, listedVersion],
  );

  // Save what the editor holds over the version it started from
  const saveDraft = useCallback(() => {
    const current = openedRef.current;
    if (current) void write(draftRef.current, current.version);
  }, [write]);

  // The notice's choices: the student's own text over the sandbox's (saved at
  // once, over the version the notice saw), or the sandbox's in the editor
  const keepMine = useCallback(() => {
    const current = openedRef.current;
    if (!current || !notice) return;
    if (notice.kind === 'changed') {
      const next = { ...current, base: notice.content, version: notice.version, eol: notice.eol };
      openedRef.current = next;
      setOpened(next);
    }
    setNotice(null);
    void write(draftRef.current, notice.version);
  }, [notice, write]);

  const takeTheirs = useCallback(() => {
    const current = openedRef.current;
    if (!current || notice?.kind !== 'changed') return;
    const raw = notice.eol === '\n' ? notice.content : notice.content.replace(/\n/g, '\r\n');
    show(current.path, raw, notice.version);
  }, [notice, show]);

  // Leaving the page with unsaved changes asks first: closing or reloading
  // the tab, and a link to another page of the app, asked about in the
  // capture phase so the router never sees a click the student takes back
  const unsavedPath = dirty && opened ? opened.path : null;
  useEffect(() => {
    if (unsavedPath === null) return;
    holdUnsaved(holder, unsavedPath);
    const stay = (e: BeforeUnloadEvent) => e.preventDefault();
    // Each panel asks about its own file; once one is taken back the click is
    // prevented and the next panel's listener lets it be
    const leave = (e: MouseEvent) => {
      if (leavesPage(e) && !confirmLeave(holder)) e.preventDefault();
    };
    window.addEventListener('beforeunload', stay);
    document.addEventListener('click', leave, true);
    return () => {
      holdUnsaved(holder, null);
      window.removeEventListener('beforeunload', stay);
      document.removeEventListener('click', leave, true);
    };
  }, [unsavedPath, holder]);

  return {
    opened,
    draft,
    edit,
    dirty,
    notice,
    message,
    opening,
    saving,
    open,
    close,
    save: saveDraft,
    keepMine,
    takeTheirs,
  };
}
