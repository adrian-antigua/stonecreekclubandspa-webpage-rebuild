import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { RateTable } from "@/components/ui/RateTable";
import { PhotoBand } from "@/components/ui/PhotoBand";
import { Reveal } from "@/components/ui/Reveal";
import { ScheduleTable } from "@/components/ui/ScheduleTable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShiftStudio } from "@/components/sections/ShiftStudio";
import { describeClass, scheduleReminders } from "@/content/groupFitness";
import schedule from "@/data/schedule.json";
import {
  adultOnlyHours,
  classFormats,
  fitnessDirector,
  floors,
  fstRates,
  heatedClasses,
  pilatesCoordinator,
  pilatesRates,
  reformerClasses,
  studios,
  trainers,
  trainingPillars,
  trainingRates,
} from "@/content/fitness";

export const metadata: Metadata = pageMeta({
  title: "Fitness Center & Classes in Covington, LA",
  description:
    "Two floors of strength and cardio, 80+ weekly group fitness classes, Pilates Reformer, SHIFT cycling and personal training at Stone Creek in Covington, LA.",
  path: "/fitness",
  image: "/images/group-fitness-barbell-class.jpg",
  imageAlt: "A group strength class at Stone Creek Club & Spa in Covington, Louisiana",
});

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CATEGORIES = ["Strength", "Cardio", "Cycling", "Mind Body", "Aquatics"];

const scheduleClasses = schedule.classes.map((c) => ({ ...c, description: describeClass(c.name) }));

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

export default function FitnessPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="Fitness"
        title="Fitness and"
        emphasis="Beyond."
        poster={{
          src: "/images/group-fitness-barbell-class.jpg",
          alt: "A packed group strength class lifting barbells in a studio with floor-to-ceiling windows",
        }}
        videoSrc="/videos/site-fitness-header-loop.mp4"
        videoRate={0.85}
        cta={{ label: "See the Schedule", href: "#schedule" }}
      />

      {/* Intro + floors */}
      <section className="tone-stone section-y">
        <div className="container-site flex flex-col gap-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col gap-6 lg:col-span-5">
              <Eyebrow number="01">The Fitness Floor</Eyebrow>
              <h2 className="font-display text-display-lg font-light text-balance">Experience Fitness at Its Best</h2>
            </Reveal>
            <Reveal delay={120} className="flex flex-col gap-6 text-body-lg text-fg-muted lg:col-span-7 lg:pt-12">
              <p>
                Abundant natural light, two-story windows, tall pine ceilings and beautiful views. Stone Creek combines the
                intimate, personalized feel of boutique studios with the expansive variety and amenities of a premier
                health club.
              </p>
              <p className="text-body">
                More than 120 pieces of strength and cardio equipment, 80+ complimentary group classes a week across five
                studios, and private and small group training.
              </p>
            </Reveal>
          </div>

          <ul className="grid border-t border-fg md:grid-cols-2">
            {floors.map((floor, i) => (
              <Reveal
                as="li"
                key={floor.level}
                delay={i * 120}
                className="flex flex-col gap-6 border-b border-line py-10 md:border-b-0 md:px-10 md:first:pl-0 md:last:border-l md:last:pr-0"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="font-display text-h2 font-light">{floor.title}</h3>
                  <p className="eyebrow text-fg-muted">{floor.level}</p>
                </div>
                <ul className="flex flex-wrap gap-x-3 gap-y-2 text-body text-fg-muted">
                  {floor.items.map((item, j) => (
                    <li key={item} className="flex items-center gap-3">
                      {j > 0 && (
                        <span aria-hidden className="text-em">
                          ·
                        </span>
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <PhotoBand
        short
        image={{
          src: "/images/fitness-floor-pine-ceilings.jpg",
          alt: "The Stone Creek fitness center's strength floor under pine ceilings, with two-story windows along one side",
        }}
      />

      {/* Adult-only hours */}
      <section className="tone-slate py-14 md:py-16" aria-labelledby="adult-hours-title">
        <div className="container-site flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-16">
          <h2 id="adult-hours-title" className="eyebrow shrink-0 text-em">
            Adult-only hours (18+)
          </h2>
          <p className="font-display text-h3 font-light text-fg md:text-right">
            Fitness floor, cardio deck &amp; basketball court — {adultOnlyHours}
          </p>
        </div>
      </section>

      {/* Group fitness */}
      <section id="group-fitness" className="tone-sand section-y" aria-labelledby="gf-title">
        <div className="container-site flex flex-col gap-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <SectionHeading number="02"
              className="lg:col-span-6"
              eyebrow="Group Fitness"
              id="gf-title"
              title="Unlimited Classes – Unlimited"
              emphasis="Results"
              intro="Over 80 complimentary classes each week, designed to energize, challenge, and inspire every fitness level — complimentary for members 14 and older."
            />
            <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:pt-10">
              <div className="flex flex-col gap-3 border-t border-fg pt-5">
                <dt className="eyebrow text-fg-muted">Five studios</dt>
                <dd>
                  <ul className="flex flex-col gap-1 text-body text-fg">
                    {studios.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="flex flex-col gap-3 border-t border-fg pt-5">
                <dt className="eyebrow text-fg-muted">Heated yoga program</dt>
                <dd className="flex flex-col gap-3 text-small text-fg-muted">
                  <p>
                    Infrared heat: hot classes run 95–105°, warm classes 83–93°. Bring a mat.
                  </p>
                  <p className="text-fg">{heatedClasses.join(" · ")}</p>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="eyebrow text-fg-muted">Class formats</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 font-display text-h3 font-light text-fg">
              {classFormats.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="text-small text-fg-muted">
              Peak Performance is a HYROX-style class and requires registration.
            </p>
          </div>

          <aside className="flex flex-col gap-3 border-l-2 border-rule bg-surface px-6 py-5 md:flex-row md:items-baseline md:gap-8">
            <p className="eyebrow shrink-0 text-em">New — SHIFT Studio</p>
            <p className="text-body text-fg-muted">
              The cycling studio has been renovated as SHIFT, a cycle + strength studio for Stages Cycling and small-group SHIFT Strength.{" "}
              <a href="#shift" className={linkClass}>
                How SHIFT works →
              </a>
            </p>
          </aside>

          <div id="schedule" className="flex scroll-mt-8 flex-col gap-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h3 className="font-display text-h2 font-light">Class Schedule</h3>
              <p className="max-w-md text-small text-fg-muted">
                Fall 2026 Group Fitness Schedule, effective {schedule.effective}. Reserve and check for changes in the Stone
                Creek Member app.
              </p>
            </div>
            <ScheduleTable classes={scheduleClasses} days={DAYS} categories={CATEGORIES} />
            <div className="flex flex-col gap-3 border-t border-line pt-6">
              <h4 className="eyebrow text-fg">Fitness reminders</h4>
              <ul className="grid gap-x-10 gap-y-2 text-small text-fg-muted md:grid-cols-2">
                {scheduleReminders.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ShiftStudio number="03" />

      {/* FITCORE / Pilates */}
      <ImageTextSection number="04"
        id="pilates"
        eyebrow="FITCORE & Pilates"
        title="The Reformer"
        emphasis="Studio"
        image={{
          src: "/images/pilates-reformer-studio.jpg",
          alt: "Three women working out on Pilates Reformers in the Stone Creek studio",
        }}
      >
        <p>
          Private sessions or small groups of up to four on the reformer, led by classically trained instructors who have
          completed more than 215 hours of training.
        </p>
        <RateTable
          caption="Reformer classes (members)"
          columns={["Per class"]}
          rows={reformerClasses.map((r) => ({ label: r.label, values: [r.member] }))}
        />
        <RateTable
          caption="Training rates"
          columns={["Member", "Non-member"]}
          rows={pilatesRates.map((r) => ({ label: r.label, values: [r.member, r.nonMember] }))}
        />
        <p className="text-small">
          Questions? {pilatesCoordinator.name}, {pilatesCoordinator.title} —{" "}
          <a href={`mailto:${pilatesCoordinator.email}`} className={linkClass}>
            {pilatesCoordinator.email}
          </a>
        </p>
      </ImageTextSection>

      {/* FST */}
      <ImageTextSection number="05"
        id="fst"
        reverse
        tone="sand"
        eyebrow="Fascial Stretch Therapy"
        title="The Art of Manual Therapy and Movement, Merged with"
        emphasis="Science"
        image={{
          src: "/images/fst-stretch-studio.jpg",
          alt: "Stretch therapy tables in a bright studio with floor-to-ceiling windows overlooking the pines",
        }}
      >
        <p>
          Experience the non-aggressive, pain-free method of assisted stretching that is widely used by elite and
          professional athletes. Fascial Stretch Therapy™ improves your flexibility by decompressing your joints and
          unwinding the connective tissue.
        </p>
        <p>
          Fascia is a type of connective tissue that surrounds muscles, groups of muscles, blood vessels, and nerves.
          Lifestyle factors can cause the fascia to become short and tight, which can transmit stress unevenly throughout
          the body. The fascial stretching technique helps the layers of fascia to become more pliable, which in turn
          increases range of motion and flexibility as well as improves movement patterns.
        </p>
        <p>
          Who can benefit from assisted stretching? Everyone! FST is the perfect complement to your health regimen,
          whether you’re a professional, athlete, weekend warrior, or just looking to improve your mobility.
        </p>
        <ul className="flex flex-col gap-2 border-l border-line pl-5 text-small">
          <li>Faster recovery from workouts and training</li>
          <li>Increased relaxation and decreased stress</li>
          <li>Improved postural alignment</li>
          <li>Complements physical therapy, soft tissue management &amp; functional therapy</li>
        </ul>
        <p>
          Looking for more? During a cupping/FST session, the practitioner will utilize various stretching and cupping
          techniques for the best of both worlds.
        </p>
        <RateTable
          caption="Rates effective November 2025"
          columns={["Member", "Non-member"]}
          rows={fstRates.map((r) => ({ label: r.label, values: [r.member, r.nonMember] }))}
        />
        <p className="text-small">
          Book with{" "}
          <a href={`mailto:${fitnessDirector.email}`} className={linkClass}>
            {fitnessDirector.email}
          </a>
          .
        </p>
      </ImageTextSection>

      {/* Personal training */}
      <section id="training" className="tone-slate section-y" aria-labelledby="pt-title">
        <div className="container-site flex flex-col gap-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-8 lg:col-span-6">
              <SectionHeading number="06"
               
                eyebrow="Personal Training"
                id="pt-title"
              title="Meet Our Lifestyle Professional"
              emphasis="Trainers"
                intro="Each of our trainers holds at least one nationally accredited certification, completes yearly continuing education and is experienced in developing safe & effective workout programs."
              />
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-h3 font-light italic text-em">
                {trainingPillars.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-5 lg:col-start-8 lg:pt-10">
              <RateTable
               
                caption="Session rates"
                columns={["60 min", "30 min & semi-private"]}
                rows={trainingRates.map((r) => ({ label: r.level, values: [r.sixty, r.thirty] }))}
              />
              <p className="text-small text-fg-muted">
                24-hour cancellation policy on personal training and Pilates Reformer; late cancellations and no-shows are
                charged in full.
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
            {trainers.map((t, i) => (
              <Reveal as="li" key={t.name} delay={(i % 4) * 80} className="flex flex-col gap-4">
                <div className="zoom-img relative aspect-square overflow-hidden bg-surface">
                  <Image
                    src={t.photo}
                    alt={`Portrait of ${t.name}`}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-h3 font-normal leading-tight text-fg">{t.name}</h3>
                  {t.title && <p className="eyebrow text-fg">{t.title}</p>}
                  <p className="text-small text-fg-muted">{t.credentials}</p>
                  {t.focus && <p className="eyebrow mt-1 leading-relaxed text-em">{t.focus}</p>}
                  {t.email && (
                    <a href={`mailto:${t.email}`} className="link-grow mt-1 w-fit text-small text-fg">
                      Contact {t.name.split(" ")[0]}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="tone-stone section-y" aria-labelledby="fitness-contact-title">
        <div className="container-site flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow number="07">Get Started</Eyebrow>
            <h2 id="fitness-contact-title" className="max-w-2xl font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              New members receive two one-hour personal training sessions or a FITCORE <em className="headline-em">class.</em>
            </h2>
            <p className="text-body text-fg-muted">
              {fitnessDirector.name}, {fitnessDirector.title} —{" "}
              <a href={`mailto:${fitnessDirector.email}`} className={linkClass}>
                {fitnessDirector.email}
              </a>
            </p>
          </div>
          <Button href="/membership#visit">Schedule a Visit</Button>
        </div>
      </section>
    </>
  );
}
