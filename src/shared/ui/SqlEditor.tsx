import { sql } from '@codemirror/lang-sql';
import { EditorView } from '@codemirror/view';
import { tags } from '@lezer/highlight';
import { createTheme } from '@uiw/codemirror-themes';
import CodeMirror from '@uiw/react-codemirror';

import './SqlEditor.css';

// Resaltado tipo DBeaver, usando solo los tokens de color de DESIGN.md
// (ninguno nuevo: el editor de SQL no se sale de la paleta de la app).
const sqlEditorTheme = createTheme({
  theme: 'dark',
  settings: {
    background: 'var(--color-bg)',
    foreground: 'var(--color-text)',
    caret: 'var(--color-primary)',
    selection: 'rgba(34, 211, 238, 0.25)',
    selectionMatch: 'rgba(34, 211, 238, 0.15)',
    gutterBackground: 'var(--color-bg)',
    gutterForeground: 'var(--color-text-muted)',
    lineHighlight: 'transparent',
  },
  styles: [
    { tag: tags.keyword, color: 'var(--color-primary-tint)', fontWeight: '700' },
    { tag: tags.operator, color: 'var(--color-text)' },
    { tag: tags.string, color: 'var(--color-success)' },
    { tag: tags.number, color: 'var(--color-primary)' },
    { tag: tags.comment, color: 'var(--color-text-muted)', fontStyle: 'italic' },
    { tag: tags.typeName, color: 'var(--color-primary)' },
    { tag: [tags.punctuation, tags.separator], color: 'var(--color-text-muted)' },
    { tag: [tags.name, tags.propertyName], color: 'var(--color-text)' },
  ],
});

const fontTheme = EditorView.theme({
  '&': { fontSize: '14px' },
  '.cm-content, .cm-gutter': { fontFamily: 'var(--font-mono)' },
});

interface SqlEditorProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
}

export const SqlEditor: React.FC<SqlEditorProps> = ({ value, onChange, readOnly = false, placeholder }) => (
  <div className={`sql-editor ${readOnly ? 'is-readonly' : ''}`}>
    <CodeMirror
      value={value}
      height="auto"
      editable={!readOnly}
      readOnly={readOnly}
      placeholder={placeholder}
      basicSetup={{
        lineNumbers: false,
        foldGutter: false,
        highlightActiveLine: false,
        highlightActiveLineGutter: false,
        autocompletion: !readOnly,
      }}
      extensions={[sql(), fontTheme, sqlEditorTheme]}
      theme="none"
      root={document}
      onChange={onChange}
    />
  </div>
);
