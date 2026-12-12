import type { HoursSchedule } from "@/content/site";
import { cn } from "@/lib/cn";

type HoursTableProps = {
  schedules: HoursSchedule[];
  variant?: "full" | "condensed";
  tone?: "light" | "dark";
  /** Columns for the full variant at md and up. */
  columns?: 1 | 2;
  className?: string;
};

const DAY_ABBR: Record<string, string> = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

/** "Monday – Thursday" / "Monday & Tuesday" → "Mon–Thu" / "Mon–Tue". */
function shortDays(days: string) {
  return days.replace(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b/g, (d) => DAY_ABBR[d] ?? d).replace(/\s*[–&]\s*/g, "–");
}

/** "4:45 AM – 9:00 PM" → "4:45a – 9p". Split counter/kitchen hours keep the counter range only. */
function shortHours(hours: string) {
  return hours
    .split(" · ")[0]
    .replace(/^Counter\s+/, "")
    .replace(/:00 (AM|PM)/g, " $1")
    .replace(/ AM/g, "a")
    .replace(/ PM/g, "p");
}

export function HoursTable({ schedules, variant = "full", columns = 2, className }: HoursTableProps) {

  if (variant === "condensed") {
    return (
      <div className={cn("grid gap-7 text-small sm:grid-cols-2 lg:grid-cols-1", className)}>
        {schedules.map((s) => (
          <div key={s.id}>
            <h3 className="mb-2 text-fg">{s.venue}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1">
              {s.rows.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="text-fg-muted">{shortDays(row.days)}</dt>
                  <dd className="whitespace-nowrap text-right tabular-nums text-fg/85">{shortHours(row.hours)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid gap-12", columns === 2 && "md:grid-cols-2 md:gap-x-16", className)}>
      {schedules.map((s) => (
        <table key={s.id} className="w-full self-start border-collapse text-left">
          <caption
            className={cn(
              "mb-4 border-b pb-4 text-left font-display text-h3 font-medium",
              "border-line text-fg",
            )}
          >
            {s.venue}
          </caption>
          <tbody>
            {s.rows.map((row) => (
              <tr key={row.days} className={cn("border-b text-small sm:text-body", "border-line")}>
                <th scope="row" className={cn("whitespace-nowrap py-3 pr-4 align-top font-medium", "text-fg")}>
                  {row.days}
                </th>
                <td className={cn("py-3 text-right align-top tabular-nums", "text-fg-muted")}>
                  {/* "Counter … · Kitchen …" splits onto separate lines; ranges never break mid-time. */}
                  {row.hours.split(" · ").map((part) => (
                    <span key={part} className="block whitespace-nowrap">
                      {part}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}
