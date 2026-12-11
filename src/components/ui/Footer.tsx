import Image from "next/image";
import Link from "next/link";
import { awardsLine, fullAddress, hours, menuGroups, site, social } from "@/content/site";
import { ClosingBand } from "./ClosingBand";

// Static on purpose: Cache Components disallows `new Date()` in a prerendered shell.
const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <>
      <ClosingBand />
      <footer className="tone-slate">
        <div className="container-site grid gap-14 pb-14 pt-20 md:pt-24 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <Link href="/" className="relative block h-12 w-[200px]" aria-label={`${site.name} — home`}>
              <Image src="/brand/logo-horizontal-white.png" alt="" fill sizes="200px" className="object-contain object-left" />
            </Link>
            <address className="flex flex-col gap-1 text-small not-italic text-fg-muted">
              <span className="eyebrow mb-2 text-fg">{site.positioning}</span>
              <span>{fullAddress}</span>
              <a href={`tel:${site.phones.main.tel}`} className="link-grow w-fit tabular-nums text-fg">
                {site.phones.main.display}
              </a>
              <a href={`mailto:${site.email}`} className="link-grow w-fit">
                {site.email}
              </a>
            </address>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="eyebrow link-grow text-fg-muted hover:text-fg">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-6 text-fg">Hours</h2>
            <dl className="flex flex-col gap-4 text-small">
              {hours.map((h) => (
                <div key={h.id}>
                  <dt className="text-fg">{h.venue}</dt>
                  <dd className="text-fg-muted">{h.condensed}</dd>
                </div>
              ))}
            </dl>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-5">
            {menuGroups.map((group) => (
              <div key={group.href}>
                <Link href={group.href} className="eyebrow text-fg-muted transition-colors hover:text-fg">
                  {group.label}
                </Link>
                <ul className="mt-4 flex flex-col gap-2 text-small">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="link-grow text-fg/85 hover:text-fg">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="container-site flex flex-col gap-6 border-t border-line py-10 text-small text-fg-muted">
          <p className="max-w-4xl">{awardsLine}</p>
          <div className="flex flex-col gap-2 md:flex-row md:justify-between">
            <p>
              © {COPYRIGHT_YEAR} {site.name}. All rights reserved.
            </p>
            <p>Demo — proof-of-concept redesign. Not the official website.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
