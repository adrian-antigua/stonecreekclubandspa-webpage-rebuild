import { cn } from "@/lib/cn";

type RateTableProps = {
  caption: string;
  /** Column headings after the first (e.g. ["Member", "Non-member"]). */
  columns: string[];
  rows: { label: string; values: (string | undefined)[] }[];
  tone?: "light" | "dark";
  className?: string;
};

/** Compact label → price table for brochure rates. */
export function RateTable({ caption, columns, rows, className }: RateTableProps) {
  return (
    <table className={cn("w-full border-collapse text-left", className)}>
      <caption className={cn("eyebrow mb-3 text-left", "text-fg-muted")}>{caption}</caption>
      <thead>
        <tr className={cn("border-b", "border-fg")}>
          <td className="py-2" />
          {columns.map((c) => (
            <th
              key={c}
              scope="col"
              className={cn("py-2 pl-4 text-right text-small font-medium", "text-fg-muted")}
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className={cn("border-b text-small sm:text-body", "border-line")}>
            <th scope="row" className={cn("py-3 pr-4 font-normal", "text-fg")}>
              {row.label}
            </th>
            {row.values.map((v, i) => (
              <td
                key={columns[i]}
                className={cn("whitespace-nowrap py-3 pl-4 text-right tabular-nums", "text-fg-muted")}
              >
                {v ?? "—"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
