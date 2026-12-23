import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { HoursTable } from "@/components/ui/HoursTable";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  cateringContact,
  cateringHighlights,
  menuHighlights,
  rentalsContact,
  smoothies,
  venues,
} from "@/content/cafe";
import { hours, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "The Café & Catering in Covington, LA",
  description:
    "The Café at Stone Creek in Covington: breakfast, lunch and dinner, nutrition shakes and PJ’s Coffee. Open to members and non-members, with catering and event venues.",
  path: "/cafe",
  image: "/images/cafe-dining-room.jpg",
  imageAlt: "The café dining room at Stone Creek Club & Spa",
});

const cafeHours = hours.filter((s) => s.id === "cafe");
const linkClass = "text-em underline underline-offset-4 hover:text-fg";

/** "Smalls & Shareables" → "smalls-shareables": a valid id for aria-labelledby. */
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CafePage() {
  return (
    <>
      <Hero
        size="page"
        videoSrc="/videos/site-cafe-header-loop.mp4"
        eyebrow="The Café at Stone Creek"
        title="The"
        emphasis="Café."
        poster={{
          src: "/images/cafe-dining-room.jpg",
          alt: "The café dining room with orange chairs and pendant lights",
        }}
        cta={{ label: "Our Menu", href: "#menu" }}
        secondary={{ label: "Catering", href: "#catering" }}
      />

      {/* Philosophy */}
      <section className="tone-stone section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow number="01">Our Philosophy</Eyebrow>
            <p className="font-display text-quote font-light italic text-balance text-fg">
              “To us, eating healthily involves much more than just tracking calories.”
            </p>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6 text-body-lg text-fg-muted lg:col-span-7 lg:pt-12">
            <p>
              Our menus are crafted to support your well-being by combining natural ingredients with carefully curated
              flavors.
            </p>
            <p className="text-body">
              Open to members and non-members, The Café serves freshly made breakfast, lunch and dinner options, including
              great salads, sandwiches, paninis and wraps, home-made soups, inspired daily specials, nutrition shakes and
              the full PJ’s Coffee of New Orleans menu. Our chicken is always cage &amp; antibiotic free and sustainably
              raised.
            </p>
            <p className="text-body">
              Ordering to go? Call{" "}
              <a href={`tel:${site.phones.cafe.tel}`} className={`tabular-nums ${linkClass}`}>
                {site.phones.cafe.display}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hours */}
      <section className="tone-sand section-y" aria-labelledby="cafe-hours-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow number="02">Hours</Eyebrow>
            <h2 id="cafe-hours-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Morning Coffee to Evening <em className="headline-em">Dinner</em>
            </h2>
            <p className="text-body text-fg-muted">
              On weekends the counter opens first; the kitchen follows half an hour later.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <HoursTable schedules={cafeHours} columns={1} />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="tone-stone section-y" aria-labelledby="menu-title">
        <div className="container-site flex flex-col gap-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading number="03" eyebrow="Our Menu" id="menu-title"
              title="From the Café"
              emphasis="Menu" />
            <div className="flex max-w-sm flex-col items-start gap-4">
              <Button variant="outline" href="/menus/stone-creek-cafe-menu.pdf">
                Download the Café Menu (PDF)
              </Button>
              <p className="text-small text-fg-muted">
                Highlights from the 2025 Café menu below. Daily specials rotate weekly.
              </p>
            </div>
          </div>
          <div className="columns-1 gap-16 md:columns-2 xl:columns-3">
            {menuHighlights.map((section) => (
              <section key={section.title} className="mb-14 break-inside-avoid" aria-labelledby={`menu-${slug(section.title)}`}>
                <div className="flex flex-col gap-2 border-b border-fg pb-4">
                  <h3 id={`menu-${slug(section.title)}`} className="font-display text-h3 font-medium">
                    {section.title}
                  </h3>
                  {section.note && <p className="text-small text-fg-muted">{section.note}</p>}
                </div>
                <ul>
                  {section.items.map((item) => (
                    <li key={item.name} className="flex items-baseline gap-3 border-b border-line py-3">
                      <span className="flex flex-col">
                        <span className="text-body text-fg">{item.name}</span>
                        {item.note && <span className="text-small text-fg-muted">{item.note}</span>}
                      </span>
                      <span aria-hidden className="flex-1" />
                      <span className="font-display text-[1.25rem] tabular-nums text-fg">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="grid gap-10 border-t border-fg pt-10 md:grid-cols-12">
            <div className="flex flex-col gap-3 md:col-span-4">
              <h3 className="font-display text-h2 font-light">Smoothies</h3>
            </div>
            <dl className="grid gap-8 sm:grid-cols-3 md:col-span-8">
              <div className="flex flex-col gap-2">
                <dt className="eyebrow text-fg-muted">Eat Fit Approved</dt>
                <dd className="text-body text-fg">{smoothies.eatFit.join(" · ")}</dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="eyebrow text-fg-muted">Also blending</dt>
                <dd className="text-body text-fg">{smoothies.more.join(" · ")}</dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="eyebrow text-fg-muted">For kids</dt>
                <dd className="text-body text-fg">{smoothies.kids.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Catering */}
      <section id="catering" className="tone-slate section-y" aria-labelledby="catering-title">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <SectionHeading number="04"
              eyebrow="Catering"
              id="catering-title"
              title="Let Stone Creek Make Your Next Meal"
              emphasis="Effortless"
              intro="Business meetings, holiday meals, birthday parties, showers, tailgates, tennis leagues and parade packages — plus PJ’s Coffee “Joe To Go.”"
            />
            <div className="flex flex-col gap-1 border-t border-line pt-6 text-body text-fg-muted">
              <p className="eyebrow text-em">{cateringContact.title}</p>
              <p className="font-display text-h3 text-fg">{cateringContact.name}</p>
              <a href={`tel:${cateringContact.phone.tel}`} className="w-fit tabular-nums underline underline-offset-4 hover:text-em">
                {cateringContact.phone.display}
              </a>
              <a href={`mailto:${cateringContact.email}`} className="w-fit break-all underline underline-offset-4 hover:text-em">
                {cateringContact.email}
              </a>
              <p className="mt-3 text-small">Orders are also taken in the café.</p>
              <Button variant="outline" href="/menus/stone-creek-catering-menu.pdf" className="mt-6 self-start">
                Download the Catering Menu (PDF)
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7 lg:pt-10">
            <h3 className="eyebrow text-fg-muted">Catering highlights · small / large</h3>
            <ul className="border-t border-line">
              {cateringHighlights.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <span className="flex flex-col">
                    <span className="text-body text-fg">{item.name}</span>
                    {item.note && <span className="eyebrow mt-1 text-em">{item.note}</span>}
                  </span>
                  <span className="shrink-0 font-display text-[1.25rem] tabular-nums text-fg-muted">{item.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-small text-fg-muted">
              Starters feed 4–6 / 8–12; salads and platters 4–6 / 10–14; entrées 8–10 / 16–20. A tailgate menu is
              available for Super Bowl parties, Mardi Gras tailgates and more.
            </p>
          </div>
        </div>
      </section>

      {/* Tower Bar */}
      <ImageTextSection number="05"
        tone="sand"
        eyebrow="Tower Bar"
        title="Poolside, Between the Pools and the"
        emphasis="Courts"
        image={{
          src: "/images/clubhouse-patio-outdoor-dining.jpg",
          alt: "Members dining at shaded tables on the clubhouse patio on a summer evening",
        }}
      >
        <p>
          Open seasonally with the full café menu, sports on big-screen TVs, and poolside service available.
        </p>
        <p className="text-small">
          No outside food or beverage, please — and glass is prohibited on the property.
        </p>
      </ImageTextSection>

      {/* Rentals */}
      <ImageTextSection number="06"
        id="rentals"
        reverse
        eyebrow="Facility Rentals"
        title="Bring Your Next Event to Your Everyday"
        emphasis="Getaway"
        image={{
          src: "/images/event-lawn-reception.jpg",
          alt: "An evening reception on the event lawn with white-draped cocktail tables beside the clubhouse",
        }}
      >
        <ul className="flex flex-col divide-y divide-line border-y border-line">
          {venues.map((v) => (
            <li key={v.name} className="flex flex-col gap-1 py-4">
              <span className="font-medium text-fg">{v.name}</span>
              <span className="text-small">{v.detail}</span>
            </li>
          ))}
        </ul>
        <p className="text-small">
          Call{" "}
          <a href={`tel:${site.phones.main.tel}`} className={`tabular-nums ${linkClass}`}>
            {site.phones.main.display}
          </a>{" "}
          for rental inquiries, or contact {rentalsContact.name} —{" "}
          <a href={`mailto:${rentalsContact.email}`} className={`break-all ${linkClass}`}>
            {rentalsContact.email}
          </a>
        </p>
      </ImageTextSection>
    </>
  );
}
