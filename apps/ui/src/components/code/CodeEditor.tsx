import { useEffect, useRef } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { oneDark } from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { python } from '@codemirror/lang-python';
import { java } from '@codemirror/lang-java';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { indentUnit, StreamLanguage } from '@codemirror/language';
import { shell } from '@codemirror/legacy-modes/mode/shell';
import { lintGutter, linter, setDiagnostics, type Diagnostic } from '@codemirror/lint';
import { EditorView, keymap } from '@codemirror/view';
import { Prec, type Extension } from '@codemirror/state';
import { useCodeFontSize } from './codeZoom';

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language: string;
  minHeight?: string;
  // The code's size; without it the one the student picked with CodeZoom
  fontSize?: string;
  onRun?: () => void;
  // Ctrl+S (Cmd+S on a Mac) calls it rather than the browser's own save
  onSave?: () => void;
  readOnly?: boolean;
  /**
   * Lines to mark as wrong, numbered from 1, each with what is wrong: an
   * embedded lesson's compile errors. A line past the end marks the last one.
   */
  problems?: readonly EditorProblem[];
}

export interface EditorProblem {
  line: number;
  message: string;
}

/** The problems as CodeMirror's diagnostics, each over its line's text */
function diagnosticsOf(doc: EditorView['state']['doc'], problems: readonly EditorProblem[]) {
  return problems.map((problem): Diagnostic => {
    const line = doc.line(Math.min(Math.max(problem.line, 1), doc.lines));
    const indent = line.text.length - line.text.trimStart().length;
    return {
      from: line.from + Math.min(indent, line.length),
      to: line.to,
      severity: 'error',
      message: problem.message,
    };
  });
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
    // An Embedded Programming sketch is C with the Arduino IDE's C++ around it
    case 'c':
    case 'cpp':
    case 'algo-c':
    case 'embedded':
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
    // The Linux and Git courses' commands and scripts
    case 'bash':
    case 'sh':
    case 'shell':
      return [...base, StreamLanguage.define(shell)];
    default:
      return base;
  }
}

export function CodeEditor({
  value,
  onChange,
  language,
  minHeight = '100px',
  fontSize,
  onRun,
  onSave,
  readOnly = false,
  problems,
}: CodeEditorProps) {
  const viewRef = useRef<EditorView | null>(null);
  const zoom = useCodeFontSize();
  const marks = problems !== undefined;
  // Marked again whenever the list changes; edits after it move the marks along
  useEffect(() => {
    const view = viewRef.current;
    if (!view || !problems) return;
    view.dispatch(setDiagnostics(view.state, diagnosticsOf(view.state.doc, problems)));
  }, [problems]);
  const extensions = getExtensions(language);
  // A linter with no source of its own holds the marks in the configuration,
  // so they outlive the editor taking new extensions as the page renders
  if (marks) extensions.push(linter(null), lintGutter());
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
      style={{ fontSize: fontSize ?? `${zoom}px` }}
      readOnly={readOnly}
      editable={!readOnly}
      onCreateEditor={(view) => {
        viewRef.current = view;
        if (problems?.length) {
          view.dispatch(setDiagnostics(view.state, diagnosticsOf(view.state.doc, problems)));
        }
      }}
      basicSetup={
        readOnly ? { lineNumbers: true, foldGutter: false, highlightActiveLine: false } : undefined
      }
    />
  );
}
