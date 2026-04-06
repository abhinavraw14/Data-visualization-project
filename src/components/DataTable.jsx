function DataTable({ columns, rows, totalRows }) {
  return (
    <section className="section-shell overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-brand-200">Preview</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">First 5 rows</h2>
        </div>
        <p className="text-sm text-slate-400">
          Showing {rows.length} of {totalRows} records
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-300"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row, index) => (
              <tr key={`preview-row-${index}`} className="hover:bg-white/5">
                {columns.map((column) => (
                  <td key={`${column}-${index}`} className="max-w-[240px] px-6 py-4 text-sm text-slate-200">
                    <div className="truncate">{String(row[column] ?? "—")}</div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DataTable;
