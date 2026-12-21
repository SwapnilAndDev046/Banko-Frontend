import { EmptyState } from './States';

// columns: [{ key, header, render?(row), align? }]
export default function DataTable({ columns, rows, rowKey, empty = 'Nothing to show yet.' }) {
  if (!rows.length) return <EmptyState title={empty} />;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="border-y border-slate-200 bg-slate-50/80 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={`px-5 py-3.5 font-bold ${c.align === 'right' ? 'text-right' : ''}`}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {rows.map((row, i) => (
            <tr key={rowKey ? rowKey(row, i) : i} className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
              {columns.map((c) => (
                <td key={c.key} className={`px-5 py-3.5 ${c.align === 'right' ? 'text-right tabular-nums' : ''}`}>
                  {c.render ? c.render(row) : row[c.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
