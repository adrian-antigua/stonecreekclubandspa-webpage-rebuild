import Link from "next/link";
import type { ReactNode } from "react";
import { draftNotice, type LegalDoc } from "@/content/legal";
import { Eyebrow } from "./Eyebrow";
import { Headline } from "./Headline";

const related = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/accessibility", label: "Accessibility" },
];

/** Highlights "[TBD: …]" so items awaiting the club's input can't be missed. */
function withTbd(text: string): ReactNode[] {
  return text.split(/(\[TBD[^\]]*\])/g).map((part, i) =>
    part.startsWith("[TBD") ? (
      <mark key={i} className="bg-accent/25 px-1 text-fg">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Plain, readable layout shared by the privacy, terms, cookie and accessibility pages. */
export function LegalPage({ doc, path }: { doc: LegalDoc; path: string }) {
  return (
    <section className="tone-stone pb-24 pt-16 md:pb-32 md:pt-24" aria-labelledby="legal-title">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <Eyebrow rule>Legal</Eyebrow>
          <Headline as="h1" size="page" id="legal-title" emphasis={doc.emphasis}>
            {doc.title}
          </Headline>
          <p className="max-w-2xl text-body-lg text-fg-muted">{doc.summary}</p>
          <p className="text-small text-fg-muted">Last updated {doc.updated}</p>
          <p role="note" className="border-l-2 border-em bg-surface px-5 py-4 text-small text-fg">
            {draftNotice}
          </p>

          <div className="flex flex-col gap-12 pt-4">
            {doc.sections.map((s) => (
              <section key={s.heading} id={s.id} className="flex scroll-mt-32 flex-col gap-4 border-t border-line pt-8">
                <h2 className="font-display text-h3 text-fg">{s.heading}</h2>
                {s.blocks.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i} className="max-w-3xl text-body text-fg-muted">
                      {withTbd(b)}
                    </p>
                  ) : (
                    <ul key={i} className="flex max-w-3xl flex-col gap-3 text-body text-fg-muted">
                      {b.list.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden className="mt-[0.8em] h-px w-3 shrink-0 bg-rule" />
                          <span>{withTbd(item)}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>

        <nav aria-label="Legal" className="lg:col-span-3 lg:col-start-10">
          <ul className="flex flex-col border-t border-line lg:sticky lg:top-32">
            {related.map((r) => (
              <li key={r.href} className="border-b border-line">
                <Link
                  href={r.href}
                  aria-current={r.href === path ? "page" : undefined}
                  className="block py-4 text-body text-fg-muted transition-colors hover:text-fg aria-[current=page]:text-fg aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
