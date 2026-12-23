import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CardRail } from "@/components/ui/CardRail";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FilmBlock } from "@/components/ui/FilmBlock";
import { Headline } from "@/components/ui/Headline";
import { Hero } from "@/components/ui/Hero";
import { HoursTable } from "@/components/ui/HoursTable";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { MembershipRates } from "@/components/ui/MembershipRates";
import { NumberedList } from "@/components/ui/NumberedList";
import { PhotoBand } from "@/components/ui/PhotoBand";
import { PullQuote } from "@/components/ui/PullQuote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatBand } from "@/components/ui/StatBand";
import {
  amenities,
  amenitiesIntro,
  amenityDetails,
  directionsUrl,
  fullAddress,
  hours,
  memberships,
  site,
  stats,
  testimonials,
} from "@/content/site";

const VISIT_HREF = "/membership#visit";

const strip = [
  { src: "/images/tennis-courts-promenade-elevated.jpg", alt: "The landscaped walkway between the banks of tennis courts, seen from above" },
  { src: "/images/fitness-floor-windows-vertical.jpg", alt: "The fitness floor running along floor-to-ceiling windows" },
  { src: "/images/clubhouse-lap-pool-exterior.jpg", alt: "The clubhouse and outdoor lap pool under a blue sky" },
  { src: "/images/spa-courtyard-mimosa-toast.jpg", alt: "A couple in robes toasting with mimosas in the spa courtyard" },
];

const experience = [
  {
    title: "Tennis & Pickleball",
    description: "14 tennis courts — 9 clay Hydro-Courts and 5 hard — plus 4 pickleball courts and a lighted practice court.",
    href: "/tennis",
  },
  {
    title: "Fitness & Group Classes",
    description: "80+ complimentary classes every week across 5 studios, plus Pilates, FITCORE and personal training.",
    href: "/group-fitness",
  },
  {
    title: "The Spa at Stone Creek",
    description: "Massages, facials, body therapies and nail care, with a cold plunge, wet sauna and whirlpool.",
    href: "/spa",
  },
  {
    title: "Kids & Family",
    description: "Pebble Creek childcare for ages 6 weeks to 13 years, youth programs, swim lessons and Parent’s Night Out.",
    href: "/kids",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero
        eyebrow="Covington, Louisiana · Since 2009"
        title="Your Everyday"
        emphasis="Getaway."
        subtitle="Whether you’re short on time or want to spend the entire day, Stone Creek is the place to forget your stresses and achieve your goals."
        poster={{
          src: "/images/tennis-courts-dusk-walkway.jpg",
          alt: "Stone Creek's lit tennis courts at dusk in Covington, Louisiana, with a walkway leading to the clubhouse",
        }}
        videoSrc="/videos/site-home-header-loop.mp4"
        cta={{ label: "Schedule a Visit", href: VISIT_HREF }}
        secondary={{ label: "Watch the film", href: "#film" }}
        scrollTo="#welcome"
      />

      {/* 00 — Intro */}
      <ImageTextSection
        id="welcome"
        number="00"
        headlineSize="card"
        eyebrow={site.positioning}
        title="From the moment you turn onto the property, you’ll know you’ve arrived"
        emphasis="someplace special."
        image={{
          src: "/images/pool-deck-wetland-pond.jpg",
          alt: "The pool deck and its blue umbrellas seen across a wetland pond",
        }}
      >
        <p>
          Stone Creek Club &amp; Spa is the Northshore Sports Resort, providing members with a relaxing &amp; inviting
          destination for their fitness, social and lifestyle needs.
        </p>
        <p>
          Stone Creek is surrounded by lush green space bordering on natural wetlands, designed to bring you closer to
          nature in the practice of mind and body fitness.
        </p>
        <p className="pt-3">
          <Button variant="text" href="/about">
            Our Story
          </Button>
        </p>
      </ImageTextSection>

      {/* Stat band */}
      <StatBand stats={stats} tone="stone" />

      {/* Four-photo strip */}
      <section aria-label="Around the club" className="tone-slate-2">
        <ul className="grid grid-cols-2 gap-px lg:grid-cols-4">
          {strip.map((img) => (
            <li key={img.src} className="zoom-img relative aspect-[4/5] overflow-hidden">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* 01 — The Stone Creek experience */}
      <section className="tone-stone section-y">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal className="flex flex-col gap-8">
            <SectionHeading number="01" eyebrow="The Stone Creek Experience" title="Everything," emphasis="under one roof." />
            <p className="max-w-md text-body text-fg-muted">
              Enjoy Northshore living as it was meant to be. Our spacious natural surroundings, genuine hospitality and
              limited enrollment allow our members the personal service, attention and space they deserve.
            </p>
            <div>
              <Button variant="outline" href="/membership">
                Explore Membership
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <NumberedList items={experience} />
          </Reveal>
        </div>
      </section>

      {/* 02 — Tennis */}
      <ImageTextSection
        number="02"
        eyebrow="Tennis & Pickleball"
        title="Where tennis"
        emphasis="thrives."
        tone="sand"
        image={{
          src: "/images/tennis-mixed-doubles-play.jpg",
          alt: "A mixed doubles pair returning a shot on a Stone Creek hard court",
        }}
        cta={{ label: "Explore Tennis", href: "/tennis" }}
      >
        <p>
          Whether you play tennis socially or competitively, Stone Creek has the facilities and programming you’ve been
          looking for. The Stone Creek tennis campus is one of the finest in the state.
        </p>
        <p>Every court is brilliantly lit with 12,000 watts per court.</p>
      </ImageTextSection>

      {/* Amenity rail */}
      <section id="amenities" className="tone-stone section-y">
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Amenities" title="A resort," emphasis="every day." intro={amenitiesIntro} />
          </div>
          <CardRail cards={amenities} label="Amenities" />
          <dl className="mt-16 grid gap-x-16 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {amenityDetails.map((a) => (
              <div key={a.title} className="flex flex-col gap-2 border-b border-line py-7">
                <dt className="font-display text-h3 font-light text-fg">{a.title}</dt>
                <dd className="text-small text-fg-muted">{a.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 03 — The Spa */}
      <ImageTextSection
        reverse
        number="03"
        eyebrow="The Spa"
        title="Escape to"
        emphasis="The Spa."
        tone="slate"
        image={{
          src: "/images/spa-guests-robes-champagne.jpg",
          alt: "Four friends in white robes sharing champagne in the spa lounge",
        }}
        cta={{ label: "Escape to The Spa", href: "/spa" }}
      >
        <p>
          Experience personalized pampering in the serene natural beauty of the Northshore. Our full-service spa offers a
          range of luxurious treatments, including massages, facials, body therapies, nail care, and hair removal.
        </p>
        <p>
          As a spa guest, enjoy full access to Stone Creek’s premium fitness facilities for the day, including our
          expansive outdoor pool area, group fitness classes, hot tub, and wet sauna.
        </p>
      </ImageTextSection>

      {/* 04 — Membership */}
      <section className="tone-sand section-y" aria-labelledby="membership-title">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              number="04"
              eyebrow="Membership"
              id="membership-title"
              title="Limited enrollment."
              emphasis="Month-to-month."
              intro="Every Stone Creek membership is month-to-month, with no term commitment."
            />
            <div className="flex flex-wrap items-center gap-8">
              <Button href={VISIT_HREF}>Schedule a Visit</Button>
              <Button variant="text" href="/membership">
                Membership Details
              </Button>
            </div>
          </div>
          <MembershipRates memberships={memberships} />
        </div>
      </section>

      {/* Photo band */}
      <PhotoBand
        image={{ src: "/images/resort-pool-splash-zone.jpg", alt: "The resort pool's zero-entry splash zone under blue umbrellas and tall pines" }}
        eyebrow="Fitness and Beyond"
        title="Fun and fitness for"
        emphasis="the whole family."
        cta={{ label: "Explore Family Offerings", href: "/kids" }}
      >
        From engaging youth programs to complimentary childcare, Stone Creek Club and Spa offers something for everyone to
        enjoy — two saltwater pools included.
      </PhotoBand>

      {/* Film */}
      <section id="film" className="tone-slate section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
          <Reveal className="flex flex-col gap-8">
            <SectionHeading eyebrow="Virtual Tour" title="Take a" emphasis="virtual tour." />
            <p className="max-w-md text-body text-fg-muted">
              We invite you to visit Stone Creek Club &amp; Spa today. Once you’re here, you’ll understand why our members
              call Stone Creek their everyday getaway.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <FilmBlock
              id={site.virtualTourVideoId}
              title="Take a Virtual Tour of Stone Creek Club & Spa"
              poster={{
                src: "/images/tennis-hard-courts-aerial.jpg",
                alt: "Aerial view of Stone Creek's tennis hard courts in Covington, lined with windscreens and tall pines",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* Pull quote */}
      <PullQuote
        quote={testimonials.carla.quote}
        attribution={testimonials.carla.attribution}
        image={{ src: "/images/tennis-doubles-handshake.jpg", alt: "Doubles players shaking hands at the net after a match" }}
      />

      {/* Location */}
      <section className="tone-sand section-y" aria-labelledby="visit-title">
        <div className="container-site grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow rule>Visit</Eyebrow>
            <Headline id="visit-title" emphasis="on the Northshore.">
              Covington,
            </Headline>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-4">
            <h3 className="eyebrow text-fg-muted">Address</h3>
            <address className="text-body-lg not-italic text-fg">{fullAddress}</address>
            <a href={`tel:${site.phones.main.tel}`} className="link-grow w-fit text-body tabular-nums text-fg-muted hover:text-fg">
              {site.phones.main.display}
            </a>
            <div className="pt-2">
              <Button variant="text" href={directionsUrl}>
                Get Directions
              </Button>
            </div>
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <HoursTable schedules={hours.filter((h) => h.id === "club")} columns={1} />
          </div>
        </div>
      </section>
    </>
  );
}
