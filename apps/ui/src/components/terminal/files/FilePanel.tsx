import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  FileCode,
  FileText,
  Folder,
  FolderOpen,
  Link2,
  Save,
} from 'lucide-react';
import {
  FILE_PANEL_LIMITS,
  type GitRepo,
  type TerminalFilesView,
} from '@cyberstars/shared/terminal';
import { CodeEditor } from '../../code/CodeEditor';
import { ResizeHandle } from '../../ui/ResizeHandle';
import { BranchName, FilesCut, StateWords } from '../git/FileStates';
import { filesInHome } from '../git/filePlaces';
import { buildFileTree, editorLanguage, type FileNode } from './fileTree';
import { useOpenFile, type FileMessage, type ReadFile, type SaveFile } from './useOpenFile';

// The file panel beside a lesson's or a project's terminal (#700), when its
// setup turns it on: the home folder's files, kept in step with the terminal,
// and a text file open in the code lessons' editor, saved back into the
// sandbox. New files, folders and deletes stay the terminal's. The panel
// folds away, the choice kept on the device; in a narrow pane the list and the
// editor take turns. A new session (Reset, another lesson) gets a new panel,
// with nothing open. In a Git lesson each file of the repository has where it
// is now beside its name (`repo`), and a deleted one Git still knows is listed.

const FOLDED_KEY = 'cyberstars.terminalFiles.folded';
const SIZE_KB = FILE_PANEL_LIMITS.fileBytes / 1024;

function readFolded(): boolean {
  try {
    return localStorage.getItem(FOLDED_KEY) === '1';
  } catch {
    return false;
  }
}

interface Props {
  files: TerminalFilesView;
  // A Git lesson's repository, when it is in the home folder
  repo?: GitRepo;
  onRead: ReadFile;
  onSave: SaveFile;
  // Called as the student types in the editor
  onEdit?: () => void;
  // Told which file is open and whether the editor holds unsaved changes to
  // it, null when none is (and when the panel goes)
  onOpenChange?: (open: OpenFileState | null) => void;
  // The pane's split with the terminal under it (`useResizeSplit`): the
  // panel's height as a percentage, and the divider under it that drags it
  split?: { size: number; dragging: boolean; onPointerDown: (e: React.PointerEvent) => void };
  // The panel's name to the leave guard (`useOpenFile`)
  guard?: string;
}

const iconButton =
  'flex items-center gap-1.5 px-2 py-1 rounded-[var(--radius-sm)] text-[12px] font-semibold bg-transparent border border-[var(--border)] text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition';

export interface OpenFileState {
  path: string;
  unsaved: boolean;
}

export function FilePanel({
  files,
  repo,
  onRead,
  onSave,
  onEdit,
  onOpenChange,
  split,
  guard,
}: Props) {
  const { t } = useTranslation();
  const [folded, setFolded] = useState(readFolded);
  const [closedFolders, setClosedFolders] = useState<Set<string>>(() => new Set());
  const file = useOpenFile(files, onRead, onSave, guard);
  const { opened, notice } = file;
  const openPath = opened?.path ?? null;
  const { dirty } = file;
  useEffect(() => {
    if (!onOpenChange) return;
    onOpenChange(openPath === null ? null : { path: openPath, unsaved: dirty });
    return () => onOpenChange(null);
  }, [onOpenChange, openPath, dirty]);
  const states = useMemo(
    () => new Map(repo ? filesInHome(repo).map((f) => [f.path, f.states]) : []),
    [repo],
  );
  const { tree, gone } = useMemo(() => {
    if (files.kind !== 'files') return { tree: [], gone: new Set<string>() };
    const here = new Set(files.entries.map((e) => e.path));
    // Deleted from the folder, and not yet from the last commit, or still in
    // conflict
    const gone = [...states]
      .filter(
        ([path, s]) =>
          !here.has(path) &&
          s.some(({ place, change }) => change === 'deleted' || place === 'conflict'),
      )
      .map(([path]) => ({ path, kind: 'other' as const, version: '' }));
    return {
      tree: buildFileTree([...files.entries, ...gone]),
      gone: new Set(gone.map((e) => e.path)),
    };
  }, [files, states]);

  const toggle = () => {
    setFolded((was) => {
      try {
        localStorage.setItem(FOLDED_KEY, was ? '0' : '1');
      } catch {
        /* the choice just isn't kept */
      }
      return !was;
    });
  };

  const pick = (path: string) => {
    if (opened?.path === path) return;
    if (file.dirty && !window.confirm(t('terminalFiles.discard', { name: opened?.path }))) return;
    void file.open(path);
  };

  const say = (message: FileMessage) =>
    'text' in message ? message.text : t(message.key, { name: message.path, size: SIZE_KB });

  const wordsOf = (path: string) => {
    const own = states.get(path);
    return (
      own && (
        <span className="shrink-0 pr-3 text-[12px]">
          <StateWords states={own} />
        </span>
      )
    );
  };

  const row = (node: FileNode, depth: number) => {
    const pad = { paddingLeft: 8 + depth * 12 };
    if (node.kind === 'folder') {
      const closed = closedFolders.has(node.path);
      const Chevron = closed ? ChevronRight : ChevronDown;
      return (
        <li key={node.path}>
          <div className="flex items-center hover:bg-[var(--glass)]">
            <button
              type="button"
              aria-expanded={!closed}
              onClick={() =>
                setClosedFolders((was) => {
                  const next = new Set(was);
                  if (closed) next.delete(node.path);
                  else next.add(node.path);
                  return next;
                })
              }
              style={pad}
              className="flex-1 min-w-0 flex items-center gap-1.5 py-1 pr-2 text-left text-[12px] font-mono text-[var(--text2)] bg-transparent border-none cursor-pointer"
            >
              <Chevron size={12} aria-hidden="true" className="shrink-0 text-[var(--text3)]" />
              <Folder size={13} aria-hidden="true" className="shrink-0 text-[var(--text3)]" />
              <span className="truncate" title={node.path}>
                {node.name}
              </span>
            </button>
            {wordsOf(node.path)}
          </div>
          {!closed && node.children.length > 0 && (
            <ul className="list-none m-0 p-0">{node.children.map((c) => row(c, depth + 1))}</ul>
          )}
        </li>
      );
    }
    const isOpen = opened?.path === node.path;
    const openable = node.kind === 'file';
    const Icon =
      node.kind === 'link' ? Link2 : editorLanguage(node.path) === 'text' ? FileText : FileCode;
    return (
      <li
        key={node.path}
        className={`flex items-center ${isOpen ? 'bg-[var(--surface)]' : openable ? 'hover:bg-[var(--glass)]' : ''}`}
      >
        <button
          type="button"
          disabled={!openable}
          title={
            openable || gone.has(node.path)
              ? node.path
              : t(`terminalFiles.notOpenable.${node.kind}`, { name: node.path })
          }
          aria-current={isOpen ? 'true' : undefined}
          onClick={() => pick(node.path)}
          style={{ paddingLeft: pad.paddingLeft + 18 }}
          className={`flex-1 min-w-0 flex items-center gap-1.5 py-1 pr-2 text-left text-[12px] font-mono border-none bg-transparent ${isOpen ? 'text-[var(--text)]' : 'text-[var(--text2)]'} ${openable ? 'cursor-pointer' : 'cursor-default opacity-60'}`}
        >
          <Icon size={13} aria-hidden="true" className="shrink-0 text-[var(--text3)]" />
          <span className="truncate">{node.name}</span>
          {isOpen && file.dirty && (
            <span
              role="img"
              aria-label={t('terminalFiles.unsaved')}
              className="ml-auto shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--warning)]"
            />
          )}
        </button>
        {wordsOf(node.path)}
      </li>
    );
  };

  const list = (
    <nav
      aria-label={t('terminalFiles.list')}
      className={`${opened ? 'hidden @lg:flex' : 'flex'} flex-col min-h-0 overflow-y-auto py-1 @lg:border-r border-[var(--border)]`}
    >
      {files.kind === 'unreadable' && <Note>{t('terminalFiles.unreadable')}</Note>}
      {files.kind === 'files' && tree.length === 0 && <Note>{t('terminalFiles.empty')}</Note>}
      {tree.length > 0 && <ul className="list-none m-0 p-0">{tree.map((n) => row(n, 0))}</ul>}
      {files.kind === 'files' && files.cut && (
        <Note>{t('terminalFiles.cut', { count: FILE_PANEL_LIMITS.entries })}</Note>
      )}
      {repo?.cut?.files && (
        <div className="px-3">
          <FilesCut repo={repo} />
        </div>
      )}
    </nav>
  );

  const noticeBar = opened && notice && (
    <div
      role="alert"
      className="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-[var(--border)] bg-[var(--surface)] text-[12px] text-[var(--text)]"
    >
      <span className="flex-1 min-w-[12rem]">
        {notice.kind === 'changed'
          ? t('terminalFiles.changed', { name: opened.path })
          : t(notice.reason === 'gone' ? 'terminalFiles.lost.gone' : 'terminalFiles.lost.other', {
              name: opened.path,
            })}
      </span>
      <button type="button" onClick={file.keepMine} disabled={file.saving} className={iconButton}>
        {notice.kind === 'changed'
          ? t('terminalFiles.keepMine')
          : notice.reason === 'gone'
            ? t('terminalFiles.saveAgain')
            : t('terminalFiles.saveOver')}
      </button>
      {notice.kind === 'changed' ? (
        <button type="button" onClick={file.takeTheirs} className={iconButton}>
          {t('terminalFiles.takeTheirs')}
        </button>
      ) : (
        <button type="button" onClick={file.close} className={iconButton}>
          {t('terminalFiles.close')}
        </button>
      )}
    </div>
  );

  const editor = opened ? (
    <div className="flex flex-col min-h-0 min-w-0">
      <div className="flex items-center gap-2 px-2 py-1 border-b border-[var(--border)]">
        <button
          type="button"
          onClick={() => {
            if (file.dirty && !window.confirm(t('terminalFiles.discard', { name: opened.path }))) {
              return;
            }
            file.close();
          }}
          aria-label={t('terminalFiles.back')}
          title={t('terminalFiles.back')}
          className="@lg:hidden w-6 h-6 flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--text3)] hover:text-[var(--text)] hover:bg-[var(--surface)] bg-transparent border-none cursor-pointer"
        >
          <ArrowLeft size={14} aria-hidden="true" />
        </button>
        <span
          className="flex-1 min-w-0 flex items-center gap-1.5 font-mono text-[12px] text-[var(--text2)]"
          title={opened.path}
        >
          <span className="truncate">{opened.path}</span>
          {file.dirty && (
            <span
              role="img"
              aria-label={t('terminalFiles.unsaved')}
              className="shrink-0 w-1.5 h-1.5 rounded-full bg-[var(--warning)]"
            />
          )}
        </span>
        <button
          type="button"
          onClick={file.save}
          disabled={!file.dirty || file.saving || notice !== null}
          title={t('terminalFiles.saveHint')}
          className={iconButton}
        >
          <Save size={13} aria-hidden="true" />
          {file.saving ? t('terminalFiles.saving') : t('terminalFiles.save')}
        </button>
      </div>
      {noticeBar}
      <div className="flex-1 min-h-0 overflow-auto">
        <CodeEditor
          value={file.draft}
          onChange={(text) => {
            file.edit(text);
            onEdit?.();
          }}
          onSave={notice ? undefined : file.save}
          language={editorLanguage(opened.path)}
          fontSize="13px"
          minHeight="100%"
        />
      </div>
    </div>
  ) : (
    <div className="hidden @lg:flex items-center justify-center p-4 text-[12px] text-[var(--text3)]">
      {file.opening ? t('terminalFiles.opening') : t('terminalFiles.pick')}
    </div>
  );

  // Open, it takes the height the divider gives it, and gives some back when
  // the terminal under it needs the room for its prompt
  const sized = !folded && split;
  return (
    <>
      <section
        aria-label={t('terminalFiles.region')}
        style={sized ? { height: `${split.size}%` } : undefined}
        className={`@container flex flex-col min-h-[2.25rem] border-b border-[var(--border)] bg-[rgba(13,17,23,0.3)] ${folded ? 'shrink-0' : sized ? 'shrink' : 'flex-[0_1_45%]'}`}
      >
        <button
          type="button"
          onClick={toggle}
          aria-expanded={!folded}
          aria-label={folded ? t('terminalFiles.show') : t('terminalFiles.hide')}
          className="shrink-0 flex items-center gap-2 px-4 py-1.5 text-left text-[12px] font-semibold text-[var(--text2)] hover:text-[var(--text)] bg-transparent border-none cursor-pointer"
        >
          <FolderOpen size={14} strokeWidth={1.75} className="text-[var(--text3)]" />
          {t('terminalFiles.title')}
          {repo && <BranchName repo={repo} />}
          {opened && (
            <span className="font-mono font-normal text-[var(--text3)] truncate">
              {opened.path}
            </span>
          )}
          <ChevronDown
            size={14}
            strokeWidth={1.75}
            className={`ml-auto shrink-0 transition-transform ${folded ? '-rotate-90' : ''}`}
          />
        </button>
        {!folded && (
          <>
            {file.message && (
              <p role="status" className="shrink-0 m-0 px-4 pb-1.5 text-[12px] text-[var(--text2)]">
                {say(file.message)}
              </p>
            )}
            <div
              className={`flex-1 min-h-0 grid grid-cols-1 grid-rows-[minmax(0,1fr)] ${repo ? '@lg:grid-cols-[min(22rem,50%)_minmax(0,1fr)]' : '@lg:grid-cols-[11rem_minmax(0,1fr)]'} border-t border-[var(--border)]`}
            >
              {list}
              {editor}
            </div>
          </>
        )}
      </section>
      {sized && (
        <ResizeHandle axis="y" onPointerDown={split.onPointerDown} dragging={split.dragging} />
      )}
    </>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="m-0 px-3 py-2 text-[12px] text-[var(--text3)]">{children}</p>;
}
