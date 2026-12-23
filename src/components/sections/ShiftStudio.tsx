import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ReelVideo } from "@/components/ui/ReelVideo";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import {
  shiftBookingSteps,
  shiftContact,
  shiftCycling,
  shiftEffective,
  shiftIntro,
  shiftPolicies,
  shiftSchedule,
  shiftSchedulePdf,
  shiftStrength,
  shiftStudioNote,
  type ShiftType,
} from "@/content/groupFitness";

const marker: Record<ShiftType, string> = {
  Cycling: "bg-em",
  Strength: "bg-fg",
};

function Track({ track }: { track: typeof shiftCycling | typeof shiftStrength }) {
  return (
    <div className="flex flex-col gap-6 border-t border-line pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="font-display text-h2 font-light text-fg">{track.title}</h3>
        <p className="eyebrow text-em">{track.price}</p>
      </div>
      <p className="font-display text-h3 font-light italic text-fg">{track.lead}</p>
      <ul className="flex flex-col gap-4 text-body text-fg-muted">
        {track.points.map((p) => (
          <li key={p} className="grid grid-cols-[0.75rem_1fr] gap-3">
            <span aria-hidden className="mt-[0.7em] h-px w-3 bg-rule" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** SHIFT Cycle + Strength Studio — how it runs, how to book, and its weekly schedule. */
export function ShiftStudio({ number }: { number: string }) {
  return (
    <section id="shift" className="tone-slate section-y" aria-labelledby="shift-title">
      <div className="container-site flex flex-col gap-20">
        {/* Intro: the SHIFT logo stands in for the name */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-8 lg:col-span-7">
            <Eyebrow number={number}>New · Cycle + Strength</Eyebrow>
            <h2 id="shift-title" className="w-full max-w-[17rem] sm:max-w-xs lg:max-w-sm">
              <Image
                src="/images/shift-studio-logo-on-dark.png"
                alt="SHIFT Cycle + Strength Studio"
                width={880}
                height={740}
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 17rem"
                className="h-auto w-full"
              />
            </h2>
            <p className="max-w-xl text-body-lg text-fg-muted">{shiftIntro}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={shiftSchedulePdf}>Download the SHIFT Schedule (PDF)</Button>
              <Button variant="text" href="#shift-schedule">
                See the class schedule
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <ReelVideo
              src="/videos/shift-studio-reel.mp4"
              poster={{
                src: "/images/shift-studio-reel-poster.jpg",
                alt: "A SHIFT instructor on a Stages bike in front of the studio’s blue chevron light wall",
              }}
              label="SHIFT Studio footage: riders in a Stages Cycling class, a coach spotting a dumbbell press, and the studio’s strength racks"
              className="mx-auto w-full max-w-xs lg:max-w-none"
            />
          </Reveal>
        </div>

        {/* The renovated studio */}
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <Reveal className="relative aspect-[4/3] overflow-hidden lg:col-span-8 lg:row-span-2 lg:aspect-auto">
            <Image
              src="/images/shift-studio-bikes-wide.jpg"
              alt="The renovated SHIFT studio: rows of Stages bikes facing blue chevron light lines, with lit mirrors and plyo boxes along the far wall"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1 lg:gap-6">
            <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/shift-studio-strength-racks.jpg"
                alt="SHIFT strength wall: two Eleiko racks with benches, bumper plates, kettlebells and medicine balls"
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={200} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/shift-studio-cycle-strength.jpg"
                alt="Strength rack and adjustable benches beside a row of Stages bikes in the SHIFT studio"
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>

        {/* Two tracks */}
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Track track={shiftCycling} />
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6">
            <Track track={shiftStrength} />
            <p className="text-small text-fg">{shiftStrength.membershipNote}</p>
          </Reveal>
        </div>

        {/* Weekly schedule */}
        <div id="shift-schedule" className="flex scroll-mt-28 flex-col gap-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-h2 font-light text-fg">SHIFT Schedule</h3>
              <p className="text-small text-fg-muted">
                Effective {shiftEffective} · All SHIFT Strength classes are 45 minutes
              </p>
            </div>
            <Button variant="outline" href={shiftSchedulePdf}>
              Download the SHIFT Schedule (PDF)
            </Button>
          </div>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-7">
            {shiftSchedule.map((d) => (
              <li key={d.day} className="flex flex-col gap-5 bg-bg p-5">
                <h4 className="eyebrow text-fg">{d.day}</h4>
                <ul className="flex flex-col gap-4">
                  {d.classes.map((c) => (
                    <li key={`${c.time}-${c.type}`} className="grid grid-cols-[3px_1fr] gap-3">
                      <span aria-hidden className={cn("h-full w-[3px]", marker[c.type])} />
                      <span className="flex flex-col">
                        <span className="tabular-nums text-fg">
                          {c.time}
                          {c.minutes && <span className="text-fg-muted"> ({c.minutes} min)</span>}
                        </span>
                        <span className={cn("eyebrow", c.type === "Cycling" ? "text-em" : "text-fg")}>
                          {c.type}
                        </span>
                        <span className="text-small text-fg-muted">{c.coach}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <ul aria-label="Legend" className="flex flex-wrap gap-x-8 gap-y-2 text-small text-fg-muted">
            <li className="flex items-center gap-3">
              <span aria-hidden className="h-4 w-[3px] bg-em" />
              Stages Cycling — complimentary, Stages+ app
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden className="h-4 w-[3px] bg-fg" />
              SHIFT Strength — $30 per class, Stone Creek Member App
            </li>
          </ul>
        </div>

        {/* Booking + policies */}
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <h3 className="eyebrow text-fg">How to book SHIFT Strength</h3>
            <ol className="border-t border-line">
              {shiftBookingSteps.map((s, i) => (
                <li key={s} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-line py-4">
                  <span aria-hidden className="eyebrow tabular-nums text-em">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body text-fg">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {shiftPolicies.map((p) => (
              <div key={p.title} className="flex flex-col gap-3 border-t border-line pt-5">
                <dt className="eyebrow text-fg">{p.title}</dt>
                <dd className="text-small text-fg-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="max-w-4xl border-l-2 border-rule pl-5 text-small text-fg-muted">
          {shiftStudioNote} Questions or need help with the Stages app? Contact {shiftContact.name} at{" "}
          <a href={`mailto:${shiftContact.email}`} className="text-em underline underline-offset-4 hover:text-fg">
            {shiftContact.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
