"use client";

import { Fragment, useId, useState } from "react";
import { cn } from "@/lib/cn";

export type ScheduleClass = {
  day: string;
  time: string;
  name: string;
  studio: string;
  /** Only where the printed schedule gives a length. */
  minutes: number | null;
  instructor: string;
  category: string;
  isNew?: boolean;
  description?: { text: string; heat?: string; note?: string };
};

type ScheduleTableProps = {
  classes: ScheduleClass[];
  days: string[];
  categories: string[];
};

const ALL = "All classes";

/** Day tabs + category filter over a static class list. Click a class for its description. */
export function ScheduleTable({ classes, days, categories }: ScheduleTableProps) {
  const [day, setDay] = useState(days[0]);
  const [category, setCategory] = useState(ALL);
  const [open, setOpen] = useState<string | null>(null);
  const selectId = useId();
  const baseId = useId();

  const rows = classes.filter((c) => c.day === day && (category === ALL || c.category === category));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Day" className="grid grid-cols-7 gap-1 md:flex md:flex-wrap md:gap-2">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={d === day}
              onClick={() => {
                setDay(d);
                setOpen(null);
              }}
              className={cn(
                "eyebrow border px-0 py-3 tracking-[0.12em] transition-colors md:px-4 md:tracking-[0.22em]",
                d === day
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-fg-muted hover:border-fg hover:text-fg",
              )}
            >
              <span className="md:hidden">{d.slice(0, 3)}</span>
              <span className="hidden md:inline">{d}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <label htmlFor={selectId} className="eyebrow shrink-0 text-fg-muted">
            Type
          </label>
          <select
            id={selectId}
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setOpen(null);
            }}
            className="w-full appearance-none rounded-[2px] border border-line bg-bg bg-[length:12px] bg-[right_1rem_center] bg-no-repeat py-3 pl-4 pr-10 text-body text-fg hover:border-fg/50 lg:w-56"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238c857b' stroke-width='1.5'/%3E%3C/svg%3E\")",
            }}
          >
            {[ALL, ...categories].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-small text-fg-muted">Select a class to read its description.</p>
      <p role="status" className="sr-only">
        {rows.length} {rows.length === 1 ? "class" : "classes"} on {day}
        {category !== ALL ? `, ${category}` : ""}
      </p>

      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          {day} classes{category !== ALL ? ` — ${category}` : ""}
        </caption>
        <thead>
          <tr className="border-b border-fg">
            <th scope="col" className="eyebrow py-3 pr-4 font-medium text-fg-muted">
              Time
            </th>
            <th scope="col" className="eyebrow py-3 pr-4 font-medium text-fg-muted">
              Class
            </th>
            <th scope="col" className="eyebrow hidden py-3 pr-4 font-medium text-fg-muted md:table-cell">
              Studio
            </th>
            <th scope="col" className="eyebrow py-3 text-right font-medium text-fg-muted">
              Length
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => {
            const key = `${c.day}-${c.time}-${c.name}-${c.studio}`;
            const isOpen = open === key;
            const panelId = `${baseId}-${key.replace(/[^a-z0-9]/gi, "")}`;
            return (
              <Fragment key={key}>
                <tr className={cn("align-baseline", isOpen ? "border-b-0" : "border-b border-line")}>
                  <td className="whitespace-nowrap py-4 pr-3 font-display text-[1.25rem] tabular-nums text-fg sm:pr-4 sm:text-[1.375rem]">{c.time}</td>
                  <td className="py-4 pr-3 sm:pr-4">
                    {c.description ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : key)}
                        className="group flex items-baseline gap-3 text-left"
                      >
                        <span className="font-medium text-fg underline-offset-4 group-hover:underline">{c.name}</span>
                        <span
                          aria-hidden
                          className={cn(
                            "inline-block font-light text-em transition-transform duration-300",
                            isOpen && "rotate-45",
                          )}
                        >
                          +
                        </span>
                      </button>
                    ) : (
                      <span className="block font-medium text-fg">{c.name}</span>
                    )}
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-small text-fg-muted">with {c.instructor}</span>
                      <span className="text-small text-fg-muted md:hidden">· {c.studio}</span>
                      {c.isNew && <span className="eyebrow bg-accent px-2 py-0.5 text-on-accent">New</span>}
                      {c.description?.heat && <span className="eyebrow text-em">Heated</span>}
                    </span>
                  </td>
                  <td className="hidden py-4 pr-4 text-fg-muted md:table-cell">{c.studio}</td>
                  <td className="whitespace-nowrap py-4 text-right tabular-nums text-fg-muted">
                    {c.minutes ? `${c.minutes} min` : <>
                        <span aria-hidden>—</span>
                        <span className="sr-only">Length not listed</span>
                      </>}
                  </td>
                </tr>
                {c.description && (
                  <tr className={cn(isOpen && "border-b border-line")}>
                    <td aria-hidden className="hidden p-0 md:table-cell" />
                    <td colSpan={3} className="p-0">
                      <div
                        id={panelId}
                        role="region"
                        aria-label={`${c.name} description`}
                        hidden={!isOpen}
                        className="pb-6"
                      >
                        <div className="flex max-w-3xl flex-col gap-3 border-l-2 border-rule bg-surface px-5 py-4">
                          <p className="text-body text-fg">{c.description.text}</p>
                          {c.description.heat && <p className="text-small text-fg-muted">{c.description.heat}</p>}
                          {c.description.note && <p className="text-small font-medium text-fg">{c.description.note}</p>}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={4} className="py-10 text-center text-fg-muted">
                No {category.toLowerCase()} classes on {day}.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
