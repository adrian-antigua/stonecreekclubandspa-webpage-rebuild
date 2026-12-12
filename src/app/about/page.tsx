import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { HoursTable } from "@/components/ui/HoursTable";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  affiliations,
  awards,
  communityPartners,
  employment,
  extraHours,
  mission,
  values,
  vision,
} from "@/content/about";
import { directionsUrl, fullAddress, hours, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About the Northshore Sports Resort",
  description:
    "Stone Creek Club & Spa is the Northshore Sports Resort, privately owned in Covington, Louisiana since 2009. Our story, mission, values, awards and hours.",
  path: "/about",
  image: "/images/clubhouse-entrance.jpg",
  imageAlt: "The front entrance of the Stone Creek Club & Spa clubhouse in Covington, Louisiana",
});

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

export default function AboutPage() {
  return (
    <>
      <Hero
        size="page"
        videoSrc="/videos/site-about-header-loop.mp4"
        eyebrow="About Stone Creek"
        title="The Northshore"
        emphasis="Sports Resort."
        poster={{
          src: "/images/clubhouse-entrance.jpg",
          alt: "The front entrance drive of the clubhouse, with landscaped beds and topiaries",
        }}
        cta={{ label: "Our Story", href: "#story" }}
      />

      {/* Intro */}
      <section className="tone-stone section-y">
        <Reveal className="container-site mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <Eyebrow>Since {site.opened} · Covington, Louisiana</Eyebrow>
          <p className="font-display text-quote font-light text-balance text-fg">
            Stone Creek Club &amp; Spa is the Northshore Sports Resort, providing members with a relaxing &amp; inviting
            destination for their fitness, social and lifestyle needs.
          </p>
        </Reveal>
      </section>

      {/* Story */}
      <ImageTextSection number="01"
        id="story"
        tone="sand"
        eyebrow="Our Story"
        title="An Idea That"
        emphasis="Evolved"
        image={{
          src: "/images/entrance-monument-sign.jpg",
          alt: "The Stone Creek Club & Spa stone entrance sign framed by spring flowers and tall pines",
        }}
      >
        <p>
          Stone Creek’s owners have always valued fitness as part of a balanced life. The original idea was a stand-out
          facility for their own employees as they grew their company on the Northshore.
        </p>
        <p>
          The idea evolved. Drawing on the best clubs and resorts they had seen around the world, they built Stone Creek in
          Covington and opened its doors in {site.opened}.
        </p>
        <p className="font-display text-h3 font-light italic text-fg">
          “Along with our members, we’ve contributed millions of dollars and countless hours of community service.”
        </p>
      </ImageTextSection>

      {/* Mission & vision */}
      <section className="tone-slate section-y" aria-label="Mission and vision">
        <div className="container-site grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className="flex flex-col gap-6">
            <h2 className="eyebrow text-em">Our Mission</h2>
            <p className="font-display text-h2 font-light text-balance text-fg">{mission}</p>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6 lg:border-l lg:border-line lg:pl-20">
            <h2 className="eyebrow text-em">Our Vision</h2>
            <p className="text-body-lg text-fg-muted">{vision}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="tone-stone section-y" aria-labelledby="values-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-6 lg:sticky lg:top-32">
              <Eyebrow number="02">Our Values</Eyebrow>
              <h2 id="values-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Five <em className="headline-em">Commitments</em>
            </h2>
            </div>
          </div>
          <ol className="border-t border-fg lg:col-span-8">
            {values.map((v, i) => (
              <Reveal as="li" key={v} delay={i * 80} className="flex items-baseline gap-6 border-b border-line py-8 md:gap-10">
                <span aria-hidden className="w-10 shrink-0 font-display text-h2 font-light tabular-nums text-em">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display text-h3 font-light text-fg">{v}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Awards */}
      <section id="awards" className="tone-sand section-y scroll-mt-20" aria-labelledby="awards-title">
        <div className="container-site flex flex-col gap-12">
          <SectionHeading number="03" eyebrow="Recognition" id="awards-title"
              title="Voted the Northshore’s"
              emphasis="Best" />
          <ul className="grid border-t border-fg md:grid-cols-3">
            {awards.map((a, i) => (
              <Reveal
                as="li"
                key={a.source}
                delay={i * 100}
                className="flex flex-col gap-3 border-b border-line py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l"
              >
                <p className="eyebrow text-fg-muted">{a.source}</p>
                <p className="font-display text-h2 font-light italic">{a.title}</p>
                <p className="text-body text-fg-muted">{a.detail}</p>
              </Reveal>
            ))}
          </ul>
          <p className="text-small text-fg-muted">{affiliations}</p>
        </div>
      </section>

      {/* Community */}
      <section id="community" className="tone-stone section-y scroll-mt-20" aria-labelledby="community-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow number="04">Community</Eyebrow>
            <h2 id="community-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              A Positive <em className="headline-em">Difference</em>
            </h2>
            <p className="text-body text-fg-muted">
              Stone Creek Club &amp; Spa has a deep-rooted history in supporting the community around us. Donation requests
              are reviewed weekly by our executive team and ownership — please send them at least 30 days ahead. We
              donate auction items, spa services, Lagniappe Cards, logo merchandise and baskets, and on-site fitness
              classes rather than money.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7 lg:col-start-6">
            <h3 className="eyebrow text-fg-muted">Community partners · member perks</h3>
            <ul className="grid border-t border-fg sm:grid-cols-2 sm:gap-x-10">
              {communityPartners.map((p) => (
                <li key={p.name} className="flex flex-col gap-1 border-b border-line py-4">
                  <span className="font-medium text-fg">{p.name}</span>
                  <span className="text-small text-fg-muted">{p.perk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Setting */}
      <ImageTextSection number="05"
        reverse
        tone="sand"
        eyebrow="The Property"
        title="Closer to"
        emphasis="Nature"
        image={{
          src: "/images/nature-walking-trail.jpg",
          alt: "A gravel walking trail lined with tall pines and holly on the Stone Creek grounds",
        }}
      >
        <p>
          Stone Creek is surrounded by lush green space bordering on natural wetlands, designed to bring you closer to
          nature in the practice of mind and body fitness.
        </p>
      </ImageTextSection>

      {/* Hours */}
      <section id="hours" className="tone-stone section-y scroll-mt-20" aria-labelledby="hours-title">
        <div className="container-site flex flex-col gap-14">
          <SectionHeading number="06" eyebrow="Club Hours" id="hours-title"
              title="When We’re"
              emphasis="Open" />
          <HoursTable schedules={hours} />
          <dl className="grid gap-8 border-t border-line pt-10 md:grid-cols-3">
            {extraHours.map((h) => (
              <div key={h.title} className="flex flex-col gap-2">
                <dt className="eyebrow text-fg-muted">{h.title}</dt>
                <dd className="text-body text-fg-muted">{h.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Map */}
      <section className="tone-sand" aria-labelledby="map-title">
        <div className="container-site grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow number="07">Find Us</Eyebrow>
            <h2 id="map-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
              On the <em className="headline-em">Northshore</em>
            </h2>
            <address className="text-body not-italic text-fg-muted">{fullAddress}</address>
            <p className="flex flex-col gap-2 text-body">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={`w-fit ${linkClass}`}>
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`tel:${site.phones.main.tel}`} className={`w-fit tabular-nums ${linkClass}`}>
                {site.phones.main.display}
              </a>
            </p>
            <p className="border-t border-line pt-6 text-small text-fg-muted">
              {employment.copy}{" "}
              <a href="/employment" className={linkClass}>
                See open positions and apply
              </a>
              .
            </p>
          </div>
          <MapEmbed className="lg:col-span-8 lg:aspect-auto lg:min-h-[28rem]" />
        </div>
      </section>
    </>
  );
}
