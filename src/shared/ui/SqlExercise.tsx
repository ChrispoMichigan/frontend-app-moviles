import { CheckCircle2, XCircle } from 'lucide-react';
import { useState } from 'react';

import { resultsMatch, runQuery } from '../lesson/sql/engine';

import { ButtonGhost } from './ButtonGhost';
import { CodeBlock } from './CodeBlock';
import { DataTable } from './DataTable';
import { SqlEditor } from './SqlEditor';

import './SqlExercise.css';

interface SqlExerciseProps {
  prompt: string;
  canonicalSql: string;
  placeholder?: string;
  index: number;
  total: number;
  completed: boolean;
  onComplete: () => void;
}

type Status = 'idle' | 'success' | 'fail' | 'error';

const ATTEMPTS_BEFORE_REVEAL = 3;

export const SqlExercise: React.FC<SqlExerciseProps> = ({
  prompt,
  canonicalSql,
  placeholder,
  index,
  total,
  completed,
  onComplete,
}) => {
  const [reopened, setReopened] = useState(false);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState<Record<string, unknown>[] | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const handleRun = () => {
    try {
      const actual = runQuery(query);
      const expected = runQuery(canonicalSql);
      setResult(actual);
      if (resultsMatch(actual, expected)) {
        setStatus('success');
        onComplete();
      } else {
        setStatus('fail');
        setAttempts((n) => n + 1);
      }
    } catch (err) {
      setResult(null);
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : String(err));
      setAttempts((n) => n + 1);
    }
  };

  const columns = result && result.length > 0 ? Object.keys(result[0]) : [];

  if (completed && !reopened) {
    return (
      <div className="sql-exercise is-completed">
        <p className="sql-exercise-counter">
          Ejercicio {index} de {total}
        </p>
        <p className="sql-exercise-prompt">{prompt}</p>
        <div className="sql-exercise-actions">
          <p className="sql-exercise-feedback is-success">
            <CheckCircle2 size={16} aria-hidden="true" /> Completado
          </p>
          <ButtonGhost onClick={() => setReopened(true)}>Intentar de nuevo</ButtonGhost>
        </div>
      </div>
    );
  }

  return (
    <div className="sql-exercise">
      <p className="sql-exercise-counter">
        Ejercicio {index} de {total}
      </p>
      <p className="sql-exercise-prompt">{prompt}</p>
      <SqlEditor value={query} onChange={setQuery} placeholder={placeholder ?? 'SELECT ...'} />
      <div className="sql-exercise-actions">
        <ButtonGhost onClick={handleRun}>Ejecutar</ButtonGhost>
        {status === 'success' && (
          <p className="sql-exercise-feedback is-success">
            <CheckCircle2 size={16} aria-hidden="true" /> Correcto
          </p>
        )}
        {status === 'fail' && (
          <p className="sql-exercise-feedback is-error">
            <XCircle size={16} aria-hidden="true" /> Esa no es la respuesta esperada
          </p>
        )}
        {status === 'error' && (
          <p className="sql-exercise-feedback is-error">
            <XCircle size={16} aria-hidden="true" /> Hay un error en tu consulta SQL
          </p>
        )}
      </div>
      {status === 'error' && <p className="sql-exercise-error-detail">{errorMessage}</p>}
      {result &&
        status !== 'error' &&
        (result.length > 0 ? (
          <DataTable columns={columns} rows={result} />
        ) : (
          <p className="sql-exercise-error-detail">0 filas</p>
        ))}
      {attempts >= ATTEMPTS_BEFORE_REVEAL && status !== 'success' && !revealed && (
        <ButtonGhost onClick={() => setRevealed(true)}>Ver solución</ButtonGhost>
      )}
      {revealed && status !== 'success' && <CodeBlock code={canonicalSql} />}
    </div>
  );
};
