import CodeMirror from '@uiw/react-codemirror';
import { oneDark } from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { indentUnit } from '@codemirror/language';
import { EditorView, keymap } from '@codemirror/view';
import { Prec, type Extension } from '@codemirror/state';

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language: string;
  minHeight?: string;
  fontSize?: string;
  onRun?: () => void;
  // Ctrl+S (Cmd+S on a Mac) calls it rather than the browser's own save
  onSave?: () => void;
  readOnly?: boolean;
}

const transparentBg = EditorView.theme({
  '&': { backgroundColor: 'transparent' },
  '.cm-gutters': {
    backgroundColor: 'transparent',
    borderRight: '1px solid rgba(123,173,219,0.15)',
  },
  '.cm-content': { backgroundColor: 'transparent' },
  '.cm-line': { backgroundColor: 'transparent' },
  '.cm-activeLine': { backgroundColor: 'rgba(123,173,219,0.08)' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent' },
});

// CodeMirror's own theme sets plain `monospace`, which Safari on macOS draws
// as Courier. The editor follows the app's code font instead, ligatures off.
const appFont = EditorView.theme({
  '.cm-scroller': { fontFamily: 'var(--mono)', fontFeatureSettings: 'var(--mono-features)' },
});

function getExtensions(language: string): Extension[] {
  const lang = language.toLowerCase();
  const base: Extension[] = [
    indentUnit.of('    '),
    EditorView.lineWrapping,
    transparentBg,
    appFont,
  ];
  switch (lang) {
    case 'python':
    case 'py':
    case 'algo-python':
      return [...base, python()];
    case 'c':
    case 'cpp':
    case 'algo-c':
      return [...base, cpp()];
    case 'java':
    case 'algo-java':
      return [...base, java()];
    // A web lesson's files: HTML closes its tags as they are typed
    case 'html':
      return [...base, html()];
    case 'css':
      return [...base, css()];
    case 'js':
    case 'javascript':
    case 'json':
      return [...base, javascript()];
    default:
      return base;
  }
}

export function CodeEditor({
  value,
  onChange,
  language,
  minHeight = '100px',
  fontSize = '16px',
  onRun,
  onSave,
  readOnly = false,
}: CodeEditorProps) {
  const extensions = getExtensions(language);
  if (onRun) {
    extensions.push(
      Prec.highest(
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              onRun();
              return true;
            },
          },
        ]),
      ),
    );
  }
  if (onSave) {
    extensions.push(
      Prec.highest(
        keymap.of([
          {
            key: 'Mod-s',
            preventDefault: true,
            run: () => {
              onSave();
              return true;
            },
          },
        ]),
      ),
    );
  }
  return (
    <CodeMirror
      value={value}
      minHeight={minHeight}
      height="auto"
      theme={oneDark}
      extensions={extensions}
      onChange={onChange}
      style={{ fontSize }}
      readOnly={readOnly}
      editable={!readOnly}
      basicSetup={
        readOnly ? { lineNumbers: true, foldGutter: false, highlightActiveLine: false } : undefined
      }
    />
  );
}
