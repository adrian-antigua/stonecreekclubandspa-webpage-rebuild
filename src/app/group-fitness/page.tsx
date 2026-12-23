import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { PhotoBand } from "@/components/ui/PhotoBand";
import { Reveal } from "@/components/ui/Reveal";
import { ScheduleTable } from "@/components/ui/ScheduleTable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { describeClass, scheduleReminders, shiftSchedulePdf } from "@/content/groupFitness";
import schedule from "@/data/schedule.json";
import {
  adultOnlyHours,
  classFormats,
  fitnessInstagram,
  floors,
  groupFitnessSchedulePdf,
  heatedClasses,
  pilatesCoordinator,
  studios,
} from "@/content/fitness";

export const metadata: Metadata = pageMeta({
  title: "Group Fitness Classes & Schedule in Covington, LA",
  description:
    "80+ complimentary group fitness classes a week at Stone Creek Club & Spa in Covington, LA: BodyPump, heated yoga, barre, Stages Cycling and more. See the schedule or download the PDF.",
  path: "/group-fitness",
  image: "/images/group-fitness-barbell-class.jpg",
  imageAlt: "A group strength class at Stone Creek Club & Spa in Covington, Louisiana",
});

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const CATEGORIES = ["Strength", "Cardio", "Cycling", "Mind Body", "Aquatics"];

const scheduleClasses = schedule.classes.map((c) => ({ ...c, description: describeClass(c.name) }));

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

export default function GroupFitnessPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="Group Fitness"
        title="Unlimited Classes –"
        emphasis="Unlimited Results."
        poster={{
          src: "/images/group-fitness-barbell-class.jpg",
          alt: "A packed group strength class lifting barbells in a studio with floor-to-ceiling windows",
        }}
        videoSrc="/videos/site-fitness-header-loop.mp4"
        videoRate={0.85}
        cta={{ label: "See the Schedule", href: "#schedule" }}
        secondary={{ label: "Download the PDF", href: groupFitnessSchedulePdf }}
      />

      {/* Classes */}
      <section id="classes" className="tone-sand section-y" aria-labelledby="gf-title">
        <div className="container-site flex flex-col gap-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <SectionHeading
              number="01"
              className="lg:col-span-6"
              eyebrow="Group Fitness"
              id="gf-title"
              title="Over 80 Classes,"
              emphasis="Five Studios"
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
                  <p>Infrared heat: hot classes run 95–105°, warm classes 83–93°. Bring a mat.</p>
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
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="tone-stone section-y scroll-mt-8" aria-labelledby="schedule-title">
        <div className="container-site flex flex-col gap-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              number="02"
              eyebrow={`${schedule.season} Schedule`}
              id="schedule-title"
              title="Class"
              emphasis="Schedule"
              intro={`Group Fitness Schedule, ${schedule.season}, effective ${schedule.effective}. Reserve and check for changes in the Stone Creek Member App.`}
            />
            <div className="flex shrink-0 flex-col items-start gap-4">
              <Button href={groupFitnessSchedulePdf}>Download the Schedule (PDF)</Button>
              <Button variant="text" href={shiftSchedulePdf}>
                SHIFT Studio schedule (PDF)
              </Button>
            </div>
          </div>

          <ScheduleTable classes={scheduleClasses} days={DAYS} categories={CATEGORIES} />

          <div className="grid gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-3 lg:col-span-7">
              <h3 className="eyebrow text-fg">Fitness reminders</h3>
              <ul className="flex flex-col gap-2 text-small text-fg-muted">
                {scheduleReminders.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 text-small text-fg-muted lg:col-span-5">
              <h3 className="eyebrow text-fg">Pilates Reformer Studio &amp; SHIFT</h3>
              <p>
                Stages Cycling classes meet in the SHIFT Studio.{" "}
                <a href="/training#shift" className={linkClass}>
                  SHIFT Strength and how to book →
                </a>
              </p>
              <p>
                Pilates Reformer classes are booked in the Stone Creek Member App. Contact {pilatesCoordinator.name.split(" ")[0]} at{" "}
                <a href={`mailto:${pilatesCoordinator.email}`} className={`break-all ${linkClass}`}>
                  {pilatesCoordinator.email}
                </a>{" "}
                or see{" "}
                <a href="/training#pilates" className={linkClass}>
                  Pilates &amp; FITCORE
                </a>
                .
              </p>
              <p>
                Follow our fitness Instagram for all fitness related news &amp; education:{" "}
                <a href={fitnessInstagram.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {fitnessInstagram.handle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PhotoBand
        short
        image={{
          src: "/images/fitness-floor-pine-ceilings.jpg",
          alt: "The Stone Creek fitness center's strength floor under pine ceilings, with two-story windows along one side",
        }}
      />

      {/* The fitness floor */}
      <section id="fitness-floor" className="tone-sand section-y" aria-labelledby="floor-title">
        <div className="container-site flex flex-col gap-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="flex flex-col gap-6 lg:col-span-5">
              <Eyebrow number="03">The Fitness Floor</Eyebrow>
              <h2 id="floor-title" className="font-display text-display-lg font-light text-balance">
                Experience Fitness at Its Best
              </h2>
            </Reveal>
            <Reveal delay={120} className="flex flex-col gap-6 text-body-lg text-fg-muted lg:col-span-7 lg:pt-12">
              <p>
                Abundant natural light, two-story windows, tall pine ceilings and beautiful views. Stone Creek combines the
                intimate, personalized feel of boutique studios with the expansive variety and amenities of a premier
                health club.
              </p>
              <p className="text-body">
                More than 120 pieces of strength and cardio equipment, 80+ complimentary group classes a week across five
                studios, and{" "}
                <a href="/training" className={linkClass}>
                  private and small group training
                </a>
                .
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
    </>
  );
}
