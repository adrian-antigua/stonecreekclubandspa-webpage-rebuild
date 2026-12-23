import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { DemoForm } from "@/components/ui/DemoForm";
import { HubSpotForm } from "@/components/ui/HubSpotForm";
import { formsLive, hubspot } from "@/content/forms";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { Hero } from "@/components/ui/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  applicationFields,
  eeoStatement,
  employmentIntro,
  meetAndGreet,
  openPositions,
  workplaceAwards,
} from "@/content/employment";

export const metadata: Metadata = pageMeta({
  title: "Employment & Jobs in Covington, LA",
  description:
    "Join the team at Stone Creek Club & Spa in Covington, LA: open positions, how to apply, and the employment application.",
  path: "/employment",
  image: "/images/aerial-clubhouse-courts-dusk.jpg",
  imageAlt: "Aerial view of Stone Creek Club & Spa in Covington, Louisiana",
});

const linkClass = "text-em underline underline-offset-4 hover:text-fg";

export default function EmploymentPage() {
  return (
    <>
      <Hero
        size="page"
        videoSrc="/videos/site-about-header-loop.mp4"
        eyebrow="Employment"
        title="Join Our"
        emphasis="Team."
        subtitle="We encourage applications at any time."
        poster={{
          src: "/images/aerial-clubhouse-courts-dusk.jpg",
          alt: "Aerial view of the clubhouse, pools and tennis courts at dusk",
        }}
        cta={{ label: "Apply Now", href: "#apply" }}
        secondary={{ label: "Open positions", href: "#positions" }}
      />

      {/* Opportunities */}
      <section id="positions" className="tone-stone section-y" aria-labelledby="positions-title">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-8 lg:col-span-5">
            <SectionHeading number="01" eyebrow="Opportunities" id="positions-title" title="Now" emphasis="Hiring." />
            <div className="flex flex-col gap-5 text-body-lg text-fg-muted">
              {employmentIntro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <div className="flex flex-col gap-14 lg:col-span-7 lg:pt-4">
            {openPositions.map((g, gi) => (
              <Reveal key={g.group} delay={gi * 120} className="flex flex-col gap-4">
                <h3 className="eyebrow text-fg">{g.group}</h3>
                <ul className="border-t border-line">
                  {g.roles.map((r) => (
                    <li key={r.title} className="flex flex-col gap-1 border-b border-line py-5">
                      <span className="font-display text-h3 font-normal text-fg">{r.title}</span>
                      {r.note && <span className="text-small text-fg-muted">{r.note}</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to apply */}
      <section className="tone-slate section-y" aria-labelledby="steps-title">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-10 lg:col-span-7">
            <SectionHeading number="02" eyebrow="How to Apply" id="steps-title" title="Two Simple" emphasis="Steps." />
            <ol className="border-t border-line">
              <li className="grid grid-cols-[3.5rem_1fr] items-baseline gap-2 border-b border-line py-6">
                <span aria-hidden className="eyebrow tabular-nums text-em">
                  01
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-display text-h3 text-fg">Complete the employment application</span>
                  <span className="text-body text-fg-muted">
                    Fill out the{" "}
                    <a href="#apply" className={linkClass}>
                      application below
                    </a>
                    . Applications are welcome at any time.
                  </span>
                </span>
              </li>
              <li className="grid grid-cols-[3.5rem_1fr] items-baseline gap-2 border-b border-line py-6">
                <span aria-hidden className="eyebrow tabular-nums text-em">
                  02
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-display text-h3 text-fg">Schedule your meet and greet</span>
                  <span className="text-body text-fg-muted">
                    Once you submit your application, email {meetAndGreet.name} at{" "}
                    <a href={`mailto:${meetAndGreet.email}`} className={`${linkClass} [overflow-wrap:anywhere]`}>
                      {meetAndGreet.email}
                    </a>{" "}
                    to schedule your meet and greet.
                  </span>
                </span>
              </li>
            </ol>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            <figure className="flex flex-col gap-4">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Image
                  src={meetAndGreet.photo}
                  alt={`Portrait of ${meetAndGreet.fullName}`}
                  fill
                  sizes="(min-width: 1024px) 28vw, 90vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className="font-display text-h3 text-fg">{meetAndGreet.fullName}</span>
                <span className="text-small text-fg-muted">
                  {meetAndGreet.title} · Meet-and-greet scheduling
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Awards */}
      <section className="tone-sand py-16 md:py-20" aria-labelledby="awards-title">
        <div className="container-site flex flex-col items-center gap-10 text-center">
          <div className="flex flex-col items-center gap-4">
            <Eyebrow>Recognition</Eyebrow>
            <Headline as="h2" id="awards-title" emphasis="Top Workplace.">
              A
            </Headline>
            <p className="max-w-xl text-body text-fg-muted">
              Named a Top Workplace by The Times-Picayune | NOLA.com.
            </p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {workplaceAwards.map((a) => (
              <li key={a.year}>
                <Image
                  src={a.src}
                  alt={`Top Workplaces ${a.year} — The Times-Picayune, NOLA.com`}
                  width={a.width}
                  height={a.height}
                  sizes="(min-width: 768px) 360px, 80vw"
                  className="h-auto w-[min(80vw,360px)]"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application */}
      <section id="apply" className="tone-stone section-y" aria-labelledby="apply-title">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-8 lg:col-span-4">
            <SectionHeading number="03" eyebrow="Apply" id="apply-title" title="Employment" emphasis="Application." />
            <p className="text-body text-fg-muted">
              Fields marked <span className="text-em">*</span> are required. After you submit, email {meetAndGreet.name} to
              schedule your meet and greet.
            </p>
            <p className="border-t border-line pt-6 text-small text-fg-muted">{eeoStatement}</p>
          </Reveal>
          <div className="lg:col-span-8">
            {formsLive ? (
              <HubSpotForm formId={hubspot.forms.employment} title="Employment application" />
            ) : (
              <DemoForm title="Employment application" fields={applicationFields} submitLabel="Submit Application" />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
