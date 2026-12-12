import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DemoForm, type FormField } from "@/components/ui/DemoForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { Reveal } from "@/components/ui/Reveal";
import { StatBand } from "@/components/ui/StatBand";
import { site } from "@/content/site";
import {
  courtAwards,
  courtReservationUrl,
  courtStats,
  juniorPrograms,
  pickleballOpenPlay,
  pros,
  tennisEvents2026,
  usaYouthProgressionUrl,
} from "@/content/tennis";

export const metadata: Metadata = pageMeta({
  title: "Tennis & Pickleball in Covington, LA",
  description:
    "Where Tennis Thrives: 9 clay Hydro-Courts, 5 hard courts, 4 pickleball courts and a lighted practice court, with adult and junior programs, in Covington, LA.",
  path: "/tennis",
  image: "/images/tennis-hard-courts-aerial.jpg",
  imageAlt: "Aerial view of the tennis courts at Stone Creek Club & Spa in Covington, Louisiana",
});

const reserveFields: FormField[] = [
  { type: "text", name: "name", label: "Name", required: true, half: true, autoComplete: "name" },
  { type: "email", name: "email", label: "Email", required: true, half: true, autoComplete: "email" },
  { type: "tel", name: "phone", label: "Phone number", half: true, autoComplete: "tel" },
  {
    type: "select",
    name: "court",
    label: "Court",
    options: ["Clay Hydro-Court", "Hard court", "Pickleball court"],
    half: true,
  },
  { type: "text", name: "when", label: "Preferred day & time", required: true },
  { type: "textarea", name: "notes", label: "Notes", rows: 3 },
];

export default function TennisPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="Tennis & Pickleball"
        title="Where Tennis"
        emphasis="Thrives."
        poster={{
          src: "/images/tennis-hard-courts-aerial.jpg",
          alt: "Blue and green hard courts lined with Stone Creek windscreens, light poles and tall pines",
        }}
        videoSrc="/videos/site-tennis-header-loop.mp4"
        cta={{ label: "Reserve a Court", href: "#reserve" }}
      />

      {/* Intro */}
      <section className="tone-stone section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow number="01">The Heart of Tennis</Eyebrow>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-8 lg:col-span-8">
            <h2 className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] font-light text-balance">
              The Stone Creek tennis campus is one of the finest in the <em className="headline-em">state.</em>
            </h2>
            <div className="grid gap-6 text-body text-fg-muted md:grid-cols-2 md:gap-10">
              <p>
                Whether you play tennis socially or competitively, Stone Creek has the facilities and programming you’ve
                been looking for — with spacious viewing areas and courts brilliantly lit for a professional-quality
                playing experience.
              </p>
              <p>
                Exceptional courts, professional coaching, and programs for every age and skill level, led by the club’s
                USPTA professionals.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Courts */}
      <StatBand stats={courtStats} title="The courts" />

      {/* Programs */}
      <ImageTextSection number="02"
        id="adult"
        eyebrow="Adult Tennis"
        title="Casual or"
        emphasis="Competitive"
        image={{
          src: "/images/tennis-adult-forehand-evening.jpg",
          alt: "A woman hitting a forehand under the court lights at dusk",
        }}
        cta={{ label: "See the 2026 Schedule", href: "#events" }}
      >
        <p>
          Take your game to the next level or simply enjoy time on the courts with friends. Stone Creek’s adult tennis
          programs aim to offer both casual and competitive players the best possible tennis experience.
        </p>
        <p>
          Stone Creek offers a variety of clinics for players at all levels. The club is also home to all levels of
          seasonal USTA and Northlake Tennis leagues, from singles to combos &amp; mixed doubles, and from beginners to
          seasoned competitors.
        </p>
      </ImageTextSection>

      <ImageTextSection number="03"
        id="junior"
        reverse
        tone="sand"
        eyebrow="Junior Tennis"
        title="Built for Every"
        emphasis="Stage"
        image={{
          src: "/images/jr-tennis-boy-forehand-clay.jpg",
          alt: "A junior player hitting a forehand on a clay Hydro-Court in front of a Stone Creek windscreen",
        }}
        cta={{ label: "USTA Youth Tennis Progression", href: usaYouthProgressionUrl }}
      >
        <p>
          Stone Creek’s Junior Tennis Programs aim to provide students with the highest level of instruction available
          in a healthy &amp; positive environment that will contribute to your child’s athletic and personal development.
        </p>
        <dl className="flex flex-col divide-y divide-line border-y border-line">
          {juniorPrograms.map((program) => (
            <div key={program.name} className="flex flex-col gap-1 py-4">
              <dt className="font-medium text-fg">{program.name}</dt>
              <dd className="text-small">{program.description}</dd>
            </div>
          ))}
        </dl>
        <p className="text-small">
          For class schedules, rates &amp; times, please call{" "}
          <a href={`tel:${site.phones.main.tel}`} className="tabular-nums text-em underline underline-offset-4">
            {site.phones.main.display}
          </a>
          .
        </p>
      </ImageTextSection>

      <ImageTextSection number="04"
        id="pickleball"
        eyebrow="Pickleball"
        title="Easy to Learn, Fun to"
        emphasis="Play"
        image={{
          src: "/images/pickleball-doubles-play.jpg",
          alt: "A doubles pickleball match on the blue courts, Stone Creek windscreen behind",
        }}
        cta={{ label: "Reserve a Court", href: "#reserve" }}
      >
        <p>
          Pickleball is one of the fastest-growing sports in the country. It’s a fun, social game designed to appeal to
          all ages &amp; all fitness levels. It’s easy to learn and fun to play, and no tennis experience is needed!
        </p>
        <p>
          Reserving a pickleball court is as easy as reserving a tennis court. Court reservations are 2 hours long and can
          be made 3 days in advance.
        </p>
        <div className="border-y border-line py-5">
          <p className="eyebrow mb-3 text-fg-muted">Open Play — all skill levels, no sign-up needed</p>
          <ul className="flex flex-col gap-1">
            {pickleballOpenPlay.map((slot) => (
              <li key={slot.day} className="flex justify-between gap-4 text-fg">
                <span>{slot.day}</span>
                <span className="tabular-nums text-fg-muted">{slot.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </ImageTextSection>

      {/* Pros */}
      <section id="pros" className="tone-sand section-y" aria-labelledby="pros-title">
        <div className="container-site flex flex-col gap-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow number="05">Meet Our Pros</Eyebrow>
              <h2 id="pros-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
              Tennis <em className="headline-em">Professionals</em>
            </h2>
            </div>
          </div>
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {pros.map((pro, i) => (
              <Reveal as="li" key={pro.email} delay={i * 100} className="flex flex-col gap-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={pro.photo}
                    alt={`Portrait of ${pro.name}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="eyebrow text-fg-muted">{pro.title}</p>
                  <h3 className="font-display text-h3 font-medium">{pro.name}</h3>
                </div>
                <p className="text-small text-fg-muted">{pro.bio}</p>
                <a
                  href={`mailto:${pro.email}`}
                  className="mt-auto w-fit text-small text-em underline underline-offset-4 hover:text-fg"
                >
                  Email {pro.name.split(" ")[0]}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="tone-stone section-y scroll-mt-20" aria-labelledby="events-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow number="06">Calendar</Eyebrow>
            <h2 id="events-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              2026 Tennis &amp; Pickleball <em className="headline-em">Schedule</em>
            </h2>
            <p className="text-body text-fg-muted">
              Proud host of The Mauti, supporting the Mauti Cancer Fund, and of Hogwatch’s Pickle &amp; Pork Tournament.
            </p>
          </div>
          <ol className="grid border-t border-fg sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
            {tennisEvents2026.map((event) => (
              <li key={event.name} className="flex items-baseline gap-6 border-b border-line py-4">
                <span className="w-36 shrink-0 whitespace-nowrap font-display text-[1.375rem] font-light tabular-nums text-fg">
                  {event.date}
                </span>
                <span className="text-body text-fg-muted">{event.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Awards */}
      <section className="tone-slate py-16 md:py-20" aria-labelledby="awards-title">
        <div className="container-site flex flex-col items-center gap-10 text-center md:flex-row md:justify-between md:text-left">
          <h2 id="awards-title" className="eyebrow text-em">
            Award Winning Courts
          </h2>
          <ul className="flex flex-col gap-8 md:flex-row md:gap-16">
            {courtAwards.map((award) => (
              <li key={award.source} className="flex flex-col gap-1">
                <span className="font-display text-h3 font-light italic text-fg">{award.title}</span>
                <span className="eyebrow text-fg-muted">{award.source}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reserve */}
      <section id="reserve" className="tone-sand section-y scroll-mt-20" aria-labelledby="reserve-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow number="07">Reserve a Court</Eyebrow>
            <h2 id="reserve-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Book Your Court <em className="headline-em">Time</em>
            </h2>
            <p className="text-body text-fg-muted">
              Members reserve courts through Club Automation — online through the Member Portal, in the Stone Creek Member
              App, or by calling the club at{" "}
              <a href={`tel:${site.phones.main.tel}`} className="tabular-nums text-em underline underline-offset-4">
                {site.phones.main.display}
              </a>
              . Reservations are complimentary for members.
            </p>
            <p className="text-small text-fg-muted">
              Prime time: Monday–Thursday 9 AM–12 PM &amp; 5–8 PM · Friday–Saturday 9 AM–12 PM.
            </p>
            <div>
              <Button variant="outline" href={courtReservationUrl}>
                Member Login to Reserve
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <DemoForm title="Request a court" fields={reserveFields} submitLabel="Request a Court" />
          </div>
        </div>
      </section>
    </>
  );
}
