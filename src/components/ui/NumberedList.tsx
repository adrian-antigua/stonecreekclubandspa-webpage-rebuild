import Link from "next/link";
import { cn } from "@/lib/cn";

export type NumberedItem = {
  title: string;
  description?: string;
  href?: string;
};

type NumberedListProps = {
  items: NumberedItem[];
  /** Number to start counting from. */
  start?: number;
  headingLevel?: "h3" | "h4";
  className?: string;
};

/** Hairline-divided rows: number, large serif title, one muted line. Hover lifts a row to the accent. */
export function NumberedList({ items, start = 1, headingLevel: Heading = "h3", className }: NumberedListProps) {
  return (
    <ol className={cn("border-t border-line", className)}>
      {items.map((item, i) => {
        const n = String(start + i).padStart(2, "0");
        const row = (
          <>
            <span aria-hidden className="eyebrow pt-3 tabular-nums text-fg-muted transition-colors duration-500 group-hover:text-em">
              {n}
            </span>
            <span className="flex flex-col gap-2">
              <Heading className="font-display text-[1.875rem] font-normal leading-[1.1] text-fg transition-colors duration-500 group-hover:text-em sm:text-[2.375rem]">
                {item.title}
              </Heading>
              {item.description && <span className="max-w-xl text-body text-fg-muted">{item.description}</span>}
            </span>
            {item.href && (
              <span
                aria-hidden
                className="hidden self-center text-xl text-fg-muted transition-all duration-500 group-hover:translate-x-1 group-hover:text-em sm:block"
              >
                →
              </span>
            )}
          </>
        );
        const rowClass = "group grid grid-cols-[auto_1fr] gap-x-6 py-7 sm:grid-cols-[auto_1fr_auto] sm:gap-x-10 lg:py-9";
        return (
          <li key={item.title} className="border-b border-line">
            {item.href ? (
              <Link href={item.href} className={rowClass}>
                {row}
              </Link>
            ) : (
              <div className={rowClass}>{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
