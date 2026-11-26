import alasql from 'alasql';

export interface ColumnSpec {
  name: string;
  type: 'INT' | 'STRING';
}

// Infiere el tipo de columna a partir del primer valor visto — evita tener que
// repetir la lista de tipos en cada lección cuando el bloque dataTable ya trae los datos.
export function inferColumns(columns: string[], rows: readonly Record<string, unknown>[]): ColumnSpec[] {
  const sample = rows[0] ?? {};
  return columns.map((name) => ({ name, type: typeof sample[name] === 'number' ? 'INT' : 'STRING' }));
}

export function seedTable(tableName: string, columns: ColumnSpec[], rows: readonly Record<string, unknown>[]): void {
  alasql(`DROP TABLE IF EXISTS ${tableName}`);
  alasql(`CREATE TABLE ${tableName} (${columns.map((c) => `${c.name} ${c.type}`).join(', ')})`);
  alasql.tables[tableName].data = rows.map((row) => ({ ...row }));
}

function sanitize(rawSql: string): string {
  return rawSql
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/--.*$/gm, '')
    .trim()
    .replace(/;\s*$/, '');
}

export function runQuery(rawSql: string): Record<string, unknown>[] {
  const sql = sanitize(rawSql);
  if (!sql) throw new Error('Escribe una consulta SQL.');
  const result = alasql(sql);
  return Array.isArray(result) ? (result as Record<string, unknown>[]) : [];
}

// Orden-sensible a propósito: desde la lección de ORDER BY/LIMIT/OFFSET, el orden
// de las filas es parte de la respuesta correcta, no solo su contenido.
export function resultsMatch(actual: Record<string, unknown>[], expected: Record<string, unknown>[]): boolean {
  const rowKey = (row: Record<string, unknown>) =>
    JSON.stringify(
      Object.keys(row)
        .sort()
        .map((k) => [k, row[k]]),
    );
  if (actual.length !== expected.length) return false;
  return actual.every((row, i) => rowKey(row) === rowKey(expected[i]));
}
