import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "./AnalyticsConsent";
import { awardsLine, fullAddress, hours, menuGroups, site, social } from "@/content/site";
import { ClosingBand } from "./ClosingBand";
import { HomeLink } from "./HomeLink";
import { HoursTable } from "./HoursTable";

// Static on purpose: Cache Components disallows `new Date()` in a prerendered shell.
const COPYRIGHT_YEAR = 2026;

/** Printed club documents, served from /public. */
const downloads = [
  { href: "/guides/stone-creek-member-guide-2026.pdf", label: "Member Guide (PDF)" },
  { href: "/schedules/group-fitness-schedule-winter-2027.pdf", label: "Group Fitness Schedule (PDF)" },
  { href: "/schedules/shift-schedule-jan-2027.pdf", label: "SHIFT Schedule (PDF)" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
];

export function Footer() {
  return (
    <>
      <ClosingBand />
      <footer className="tone-slate">
        <div className="container-site grid gap-14 pb-16 pt-20 md:pt-24 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <HomeLink className="relative block h-12 w-[200px]" aria-label={`${site.name} — home`}>
              <Image src="/brand/logo-horizontal-white.png" alt="" fill sizes="200px" className="object-contain object-left" />
            </HomeLink>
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
            <ul aria-label="Downloads" className="flex flex-col gap-2 text-small">
              {downloads.map((d) => (
                <li key={d.href}>
                  <a href={d.href} className="link-grow text-fg/85 hover:text-fg">
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8">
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

        <section aria-labelledby="footer-hours" className="container-site flex flex-col gap-8 border-t border-line py-12">
          <h2 id="footer-hours" className="eyebrow text-fg">
            Hours
          </h2>
          <HoursTable
            schedules={hours}
            variant="condensed"
            className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          />
        </section>

        <div className="container-site flex flex-col gap-6 border-t border-line py-10 text-small text-fg-muted">
          <p className="max-w-4xl">{awardsLine}</p>
          <div className="flex flex-col gap-2 md:flex-row md:justify-between">
            <p>
              © {COPYRIGHT_YEAR} {site.name}. All rights reserved.
            </p>
            <ul aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline-offset-4 hover:text-fg hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className="underline-offset-4 hover:text-fg hover:underline" />
              </li>
            </ul>
            <p>Demo — proof-of-concept redesign. Not the official website.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
