import clsx from 'clsx';

export type Column<T> = {
  key: keyof T;
  label: string;
  className?: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

export function DataTable<T extends { id: string }>({
  columns,
  rows
}: {
  columns: Column<T>[];
  rows: T[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface/80">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-white/5 text-left text-xs uppercase tracking-wide text-inkMuted">
          <tr>
            {columns.map((col) => (
              <th key={String(col.key)} className={clsx('px-4 py-3', col.className)}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-white/5">
              {columns.map((col) => (
                <td key={String(col.key)} className={clsx('px-4 py-3', col.className)}>
                  {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
