import type { ReactNode } from "react";

/**
 * Plain HTML data table in the kit's table style (.pk-ctable), with a real
 * header for every column (including the first) and th scope="row" cells.
 * Used for the subscription savings table and the nutrition label.
 */
export function DataTable({
  caption,
  columns,
  rows,
  note,
  highlight,
}: {
  caption: string;
  columns: string[];
  rows: { label: string; cells: ReactNode[] }[];
  note?: ReactNode;
  /** Index into `columns` (0 is the row header column) to highlight. */
  highlight?: number;
}) {
  return (
    <div className="pk-lrn-table">
      <div className="pk-ctable">
        <div className="pk-ctable__scroll" tabIndex={0} role="region" aria-label={caption}>
          <table>
            <caption className="pk-sr-only">{caption}</caption>
            <thead>
              <tr>
                {columns.map((c, i) => (
                  <th key={c} scope="col" className={i === highlight ? "is-us" : undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {r.cells.map((c, i) => (
                    <td key={i} className={[i + 1 === highlight ? "is-us" : "", c == null ? "is-empty" : ""].join(" ").trim() || undefined}>
                      {c ?? "–"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note ? <p className="pk-ctable__note">{note}</p> : null}
      </div>
    </div>
  );
}
