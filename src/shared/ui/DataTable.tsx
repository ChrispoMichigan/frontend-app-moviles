import './DataTable.css';

interface DataTableProps {
  columns: string[];
  rows: readonly Record<string, unknown>[];
  caption?: string;
}

export const DataTable: React.FC<DataTableProps> = ({ columns, rows, caption }) => (
  <div className="data-table-wrap">
    {caption && <p className="data-table-caption">{caption}</p>}
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={col}>{String(row[col] ?? '')}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
