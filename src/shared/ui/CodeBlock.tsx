import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

import { SqlEditor } from './SqlEditor';

import './CodeBlock.css';

interface CodeBlockProps {
  code: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Sin Clipboard API disponible: no hacemos nada, el boton simplemente no confirma.
    }
  };

  return (
    <div className="code-block">
      <SqlEditor value={code} readOnly />
      <span className={`code-block-copied-label ${copied ? 'is-visible' : ''}`} role="status">
        Copiado
      </span>
      <button type="button" className="code-block-copy" onClick={handleCopy} aria-label="Copiar codigo">
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </button>
    </div>
  );
};
