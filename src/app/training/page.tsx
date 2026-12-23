import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { ImageTextSection } from "@/components/ui/ImageTextSection";
import { RateTable } from "@/components/ui/RateTable";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ShiftStudio } from "@/components/sections/ShiftStudio";
import {
  fitnessDirector,
  fstRates,
  pilatesCoordinator,
  pilatesRates,
  reformerClasses,
  trainers,
  trainingPillars,
  trainingRates,
} from "@/content/fitness";

export const metadata: Metadata = pageMeta({
  title: "Personal Training, SHIFT, FST & Pilates in Covington, LA",
  description:
    "Personal training, the SHIFT Cycle + Strength Studio, Fascial Stretch Therapy and Pilates Reformer at Stone Creek Club & Spa in Covington, LA.",
  path: "/training",
  image: "/images/shift-studio-bikes-wide.jpg",
  imageAlt: "The SHIFT Cycle + Strength Studio at Stone Creek Club & Spa in Covington, Louisiana",
});

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

/** Training: Personal Training, then SHIFT, Fascial Stretch Therapy and Pilates. Group fitness lives at /group-fitness. */
export default function TrainingPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="Training"
        title="Fitness and"
        emphasis="Beyond."
        poster={{
          src: "/images/fitness-floor-pine-ceilings.jpg",
          alt: "The Stone Creek fitness center's strength floor under pine ceilings, with two-story windows along one side",
        }}
        cta={{ label: "Meet Our Trainers", href: "#training" }}
        secondary={{ label: "SHIFT Studio", href: "#shift" }}
      />

      {/* Personal training */}
      <section id="training" className="tone-stone section-y" aria-labelledby="pt-title">
        <div className="container-site flex flex-col gap-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col gap-8 lg:col-span-6">
              <SectionHeading
                number="01"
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

      <ShiftStudio number="02" />

      {/* FST */}
      <ImageTextSection
        number="03"
        id="fst"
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

      {/* FITCORE / Pilates */}
      <ImageTextSection
        number="04"
        reverse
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

      {/* Contact */}
      <section className="tone-stone section-y" aria-labelledby="fitness-contact-title">
        <div className="container-site flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow number="05">Get Started</Eyebrow>
            <h2 id="fitness-contact-title" className="max-w-2xl font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              New members receive two one-hour personal training sessions and a complimentary FITCORE <em className="headline-em">class.</em>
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
