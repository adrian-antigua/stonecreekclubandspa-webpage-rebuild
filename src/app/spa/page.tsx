import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { HoursTable } from "@/components/ui/HoursTable";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { FilmBlock } from "@/components/ui/FilmBlock";
import { Reveal } from "@/components/ui/Reveal";
import { hours, site } from "@/content/site";
import {
  spaAmenities,
  spaCancellationPolicy,
  spaDirector,
  spaInstagram,
  spaLinks,
  spaMenu,
  spaPackages,
  spaReviews,
} from "@/content/spa";

export const metadata: Metadata = pageMeta({
  title: "Day Spa & Massage in Covington, LA",
  description:
    "The Spa at Stone Creek, a full-service day spa in Covington, LA: massages, facials, body treatments, nail services and Creekside Retreats. Book online.",
  path: "/spa",
  image: "/images/spa-relaxation-lounge.jpg",
  imageAlt: "The relaxation lounge at The Spa at Stone Creek in Covington, Louisiana",
});

const spaHours = hours.filter((s) => s.id === "spa");

const newTab = <span className="sr-only"> (opens in a new tab)</span>;

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

export default function SpaPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="The Spa at Stone Creek"
        title="Escape to"
        emphasis="The Spa."
        poster={{
          src: "/images/spa-relaxation-lounge.jpg",
          alt: "Guests in robes resting on loungers in the spa relaxation lounge",
        }}
        videoSrc="/videos/site-spa-header-loop.mp4"
        videoRate={0.85}
        cta={{ label: "Book an Appointment", href: "#book" }}
      />

      {/* Intro */}
      <section className="tone-stone section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow number="01">Full-Service Day Spa</Eyebrow>
            <h2 className="font-display text-display-lg font-light text-balance">Escape to The Spa at Stone Creek</h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6 text-body-lg text-fg-muted lg:col-span-7 lg:pt-12">
            <p>
              Experience personalized pampering in the serene natural beauty of the Northshore. Our full-service spa
              offers a range of luxurious treatments, including massages, facials, body therapies, nail services, and
              hair removal.
            </p>
            <p className="text-body">
              Nine treatment rooms, a private relaxation lounge, and an outdoor garden courtyard. Indulge in a glass of
              champagne or herbal tea to unwind.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Day access perk */}
      <section className="tone-slate py-16 md:py-20" aria-labelledby="day-access-title">
        <div className="container-site flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-16">
          <h2 id="day-access-title" className="eyebrow shrink-0 text-em">
            Spend the day with us
          </h2>
          <p className="max-w-3xl font-display text-h3 font-light italic text-fg md:text-right">
            Spa guests enjoy full day access to the club — fitness amenities, resort pool, hot tub, cold plunge, and wet sauna.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="tone-sand section-y" aria-labelledby="packages-title">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow number="02">Spa Packages</Eyebrow>
              <h2 id="packages-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              The Creekside <em className="headline-em">Retreats</em>
            </h2>
            </div>
            <p className="max-w-md text-body text-fg-muted">
              Each retreat includes a spa meal and a complimentary glass of champagne, with gratuities included.
            </p>
          </div>
          <ul className="grid gap-14 md:grid-cols-2 md:gap-10">
            {spaPackages.map((pkg, i) => (
              <Reveal as="li" key={pkg.name} delay={i * 120} className="flex flex-col gap-6">
                <div className="relative aspect-[3/2] overflow-hidden bg-surface">
                  <Image src={pkg.image.src} alt={pkg.image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-fg pb-5">
                  <h3 className="font-display text-h3 font-medium">{pkg.name}</h3>
                  {pkg.price.startsWith("$") ? (
                    <p className="font-display text-h2 font-light tabular-nums">{pkg.price}</p>
                  ) : (
                    <a href={`tel:${site.phones.spa.tel}`} className="eyebrow shrink-0 text-em underline-offset-4 hover:underline">
                      {pkg.price}
                    </a>
                  )}
                </div>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-body text-fg-muted">
                  {pkg.includes.map((item, j) => (
                    <li key={item} className="flex items-center gap-3">
                      {j > 0 && <span aria-hidden className="text-em">·</span>}
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <p className="border-t border-line pt-8 text-body text-fg-muted">
            <span className="font-medium text-fg">Spa Day Groups</span> — full club access, the café menu served for
            your group, and a complimentary bottle of champagne. Call The Spa at{" "}
            <a href={`tel:${site.phones.spa.tel}`} className="tabular-nums text-em underline underline-offset-4">
              {site.phones.spa.display}
            </a>{" "}
            to plan yours, or{" "}
            <a href={spaLinks.groupInquiry} target="_blank" rel="noopener noreferrer" className={linkClass}>
              inquire about a group booking{newTab}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="tone-stone section-y" aria-labelledby="menu-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-4">
            <div className="flex flex-col gap-6 lg:sticky lg:top-32">
              <Eyebrow number="03">Spa Menu</Eyebrow>
              <h2 id="menu-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
                Services
              </h2>
              <nav aria-label="Spa menu categories">
                <ul className="flex flex-wrap gap-x-6 gap-y-3 lg:flex-col lg:gap-3">
                  {spaMenu.map((cat) => (
                    <li key={cat.id}>
                      <a
                        href={`#${cat.id}`}
                        className="eyebrow text-fg-muted underline-offset-8 transition-colors hover:text-fg hover:underline"
                      >
                        {cat.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <p className="hidden text-small text-fg-muted lg:block">
                {spaCancellationPolicy}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-16 lg:col-span-8">
            {spaMenu.map((cat) => (
              <section key={cat.id} id={cat.id} className="scroll-mt-8" aria-labelledby={`${cat.id}-title`}>
                <div className="flex flex-col gap-3 border-b border-fg pb-5">
                  <h3 id={`${cat.id}-title`} className="font-display text-h2 font-light">
                    {cat.title}
                  </h3>
                  {cat.intro && <p className="text-small text-fg-muted">{cat.intro}</p>}
                </div>
                <ul>
                  {cat.services.map((service) => (
                    <li
                      key={service.name}
                      className="flex items-baseline justify-between gap-6 border-b border-line py-5 sm:gap-8"
                    >
                      <div className="flex max-w-prose flex-col gap-1">
                        <h4 className="text-body font-medium text-fg">{service.name}</h4>
                        {service.note && <span className="text-small text-fg-muted">{service.note}</span>}
                        {service.description && (
                          <p className="mt-1 text-small text-fg-muted">{service.description}</p>
                        )}
                      </div>
                      <dl className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:gap-6">
                        {service.options.map((opt) => (
                          <div key={`${opt.duration}-${opt.price}`} className="flex items-baseline gap-3">
                            {opt.duration ? (
                              <dt className="eyebrow text-fg-muted">{opt.duration}</dt>
                            ) : (
                              <dt className="sr-only">Price</dt>
                            )}
                            <dd className="font-display text-[1.375rem] tabular-nums text-fg">{opt.price}</dd>
                          </div>
                        ))}
                      </dl>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="text-small text-fg-muted lg:hidden">
              {spaCancellationPolicy}
            </p>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section id="amenities" className="tone-sand section-y" aria-labelledby="amenities-title">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-6">
            <Eyebrow number="04">Spa Amenities</Eyebrow>
            <h2 id="amenities-title" className="max-w-2xl font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Destress, Steam, and <em className="headline-em">Soak</em>
            </h2>
          </div>
          <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
            {spaAmenities.map((a, i) => (
              <Reveal as="li" key={a.name} delay={i * 100} className="flex flex-col gap-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image src={a.image.src} alt={a.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-h3 font-medium">{a.name}</h3>
                  <p className="text-body text-fg-muted">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Film */}
      <section className="tone-sand section-y" aria-label="The Spa at Stone Creek film">
        <div className="container-site">
          <Reveal>
            <FilmBlock
              id="OjdnYDQkyE0"
              title="The Spa at Stone Creek"
              poster={{
                src: "/images/spa-courtyard-loungers.jpg",
                alt: "Cushioned loungers along the covered walkway of The Spa's garden courtyard",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="tone-slate section-y" aria-labelledby="reviews-title">
        <div className="container-site flex flex-col gap-16">
          <h2 id="reviews-title" className="eyebrow text-center text-em">
            Reviews
          </h2>
          <ul className="grid gap-14 lg:grid-cols-3 lg:gap-12">
            {spaReviews.map((r, i) => (
              <Reveal as="li" key={r.attribution} delay={i * 120}>
                <figure className="flex h-full flex-col gap-6 border-t border-line pt-8">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <Image src={r.image.src} alt={r.image.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="zoom-img object-cover" />
                  </div>
                  <span aria-hidden className="font-display text-[4rem] leading-none text-em">
                    “
                  </span>
                  <blockquote className="-mt-8 font-display text-h3 font-light italic text-fg text-pretty">
                    <p>{r.quote}</p>
                  </blockquote>
                  <figcaption className="eyebrow mt-auto text-fg-muted">— {r.attribution}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Gifts & parties */}
      <ImageTextSection number="05"
        eyebrow="Gift Cards & Spa Parties"
        title="Share the"
        emphasis="Getaway"
        image={{
          src: "/images/spa-pedicure-service.jpg",
          alt: "Friends in robes laughing together during pedicures at The Spa",
        }}
        cta={{ label: "Inquire About a Group Booking", href: spaLinks.groupInquiry }}
      >
        <p>
          The Spa is the perfect place for a variety of parties, and each one is customized.
        </p>
        <p>
          Give the gift of a getaway:{" "}
          <a href={spaLinks.giftCards} target="_blank" rel="noopener noreferrer" className={linkClass}>
            buy a spa gift card online{newTab}
          </a>
          .
        </p>
        <p>
          Follow along on Instagram at{" "}
          <a
            href={spaInstagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-em underline underline-offset-4"
          >
            {spaInstagram.handle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </ImageTextSection>

      {/* Book */}
      <section id="book" className="tone-sand section-y" aria-labelledby="book-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <div className="flex flex-col gap-6">
              <Eyebrow number="06">Book an Appointment</Eyebrow>
              <h2 id="book-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
                Reserve Your <em className="headline-em">Time</em>
              </h2>
              <p className="text-body-lg text-fg-muted">
                Book online, or call The Spa at{" "}
                <a href={`tel:${site.phones.spa.tel}`} className="tabular-nums text-em underline underline-offset-4">
                  {site.phones.spa.display}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button href={spaLinks.book}>
                Book Online{newTab}
              </Button>
              <Button variant="outline" href={`tel:${site.phones.spa.tel}`}>
                Call {site.phones.spa.display}
              </Button>
            </div>
            <ul className="flex flex-col gap-3 border-t border-line pt-6 text-body text-fg-muted">
              <li>
                <a href={spaLinks.giftCards} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Buy a gift card online{newTab}
                </a>
              </li>
              <li>
                <a href={spaLinks.groupInquiry} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Inquire about a group booking{newTab}
                </a>
              </li>
            </ul>
            <p className="text-small text-fg-muted">
              {spaCancellationPolicy} Please note: no phone calls in the spa.
            </p>
            <p className="text-small text-fg-muted">
              <span className="text-fg">{spaDirector.name}</span>, {spaDirector.title}
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <HoursTable schedules={spaHours} columns={1} />
          </div>
        </div>
      </section>
    </>
  );
}
