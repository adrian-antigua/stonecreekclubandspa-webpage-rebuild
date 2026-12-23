import type { Metadata } from "next";
import { pageMeta } from "@/content/seo";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DemoForm } from "@/components/ui/DemoForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { MembershipRates } from "@/components/ui/MembershipRates";
import { FilmBlock } from "@/components/ui/FilmBlock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { visitFormFields } from "@/content/forms";
import { cn } from "@/lib/cn";
import {
  memberServicesTeam,
  memberships,
  newMemberBenefits,
  site,
  trainAwayCopy,
  virtualTourUrl,
} from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Club Membership in Covington, LA",
  description:
    "Individual, Couple and Family memberships at Stone Creek Club & Spa in Covington, LA: tennis, fitness, pools and spa amenities, month-to-month.",
  path: "/membership",
  image: "/images/clubhouse-lap-pool-exterior.jpg",
  imageAlt: "The clubhouse and saltwater lap pool at Stone Creek Club & Spa",
});

const MEMBER_GUIDE_PDF = "/guides/stone-creek-member-guide-2026.pdf";

const policyNotes = [
  {
    title: "Membership Holds",
    body: [
      "Memberships may be placed on hold for a minimum of 1 month and a maximum of 3 months per calendar year, with 30 days’ notice.",
      "A $75 monthly hold fee (plus tax) applies. It reserves your membership, so you won’t pay an enrollment fee when you reactivate. Holds for medical reasons are free for up to 3 months with physician documentation.",
    ],
  },
  {
    title: "Youth Access",
    body: [
      "Adult-only hours on the fitness floor, cardio floor and basketball court: Monday–Friday 11:00 AM–1:00 PM and Monday–Thursday 5:30–7:00 PM.",
      "Members 14–17 may enter the club unescorted. Members 13 and under must be checked in and supervised by an adult; ages 11–13 may use the strength and cardio floors during Family Workout Times (Wednesday & Thursday 7 PM–close, Friday 1 PM–close, Saturday & Sunday 12 PM–close) after completing YEP training.",
    ],
  },
  {
    title: "Guests",
    body: [
      "Stone Creek Club & Spa is a private club for the enjoyment of members and their guests. Guests must be accompanied by a member or they must present a valid club guest pass upon check-in.",
      "Members may bring up to 4 guests per day per membership; to bring more, contact Member Services — approval is based on club usage and requested access times. A guest may visit a maximum of 6 times per calendar year. Guests under 18 require a liability waiver completed by a guardian, guests 16 and older must present a government-issued photo ID, and guests under 14 must be closely supervised by an adult (within arm’s reach). As a member, you are responsible for your guest’s conduct during each visit.",
      "Guest usage may be restricted or prohibited during special events, such as Memorial Day and July 4th, and others as posted.",
      "Guest fees per calendar day: with a member, $20 (ages 1–13) or $40 (14 and over). With a guest pass, $25 (1–13) or $50 (14 and over). Members of IHRSA affiliate clubs, $40 — out-of-town guests who are members of an IHRSA club in their hometown may present their ID & club membership card and pay the guest fee. Call 985.801.7117 for more information.",
    ],
  },
  {
    title: "Traveling? TrainAway",
    body: [trainAwayCopy],
  },
];

export default function MembershipPage() {
  return (
    <>
      <Hero
        size="page"
        videoSrc="/videos/site-membership-header-loop.mp4"
        eyebrow="Membership"
        title="Become a"
        emphasis="Member."
        poster={{
          src: "/images/clubhouse-lap-pool-exterior.jpg",
          alt: "The clubhouse and outdoor lap pool under a clear blue sky",
        }}
        cta={{ label: "Schedule a Visit", href: "#visit" }}
      />

      {/* Intro */}
      <section className="tone-stone section-y">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow number="01">Membership</Eyebrow>
            <h2 className="font-display text-display-lg font-light">
              Everyday <em className="headline-em">Getaway.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-6 text-body-lg text-fg-muted lg:col-span-7 lg:pt-12">
            <p>
              Enjoy Northshore living as it was meant to be at Stone Creek Club &amp; Spa. Our spacious natural
              surroundings, genuine hospitality and limited enrollment allow our members the personal service, attention
              and space they deserve. Discover an environment where every detail — from the exquisite facilities,
              state-of-the-art equipment and luxurious amenities to the highly trained and caring staff — is focused on
              fulfilling your unique fitness, social and recreational needs.
            </p>
            <p>
              We invite you to visit Stone Creek Club &amp; Spa today. Once you’re here, you’ll understand why our members
              call Stone Creek their everyday getaway.
            </p>
            <div className="pt-2">
              <Button variant="text" href={virtualTourUrl}>
                Take a Virtual Tour
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Film */}
      <section className="tone-stone pb-24 sm:pb-32" aria-label="Your Everyday Getaway film">
        <div className="container-site">
          <Reveal>
            <FilmBlock
              id="IyZPOZp-AyI"
              title="Stone Creek Club and Spa — Your Everyday Getaway"
              poster={{
                src: "/images/tennis-courts-promenade-elevated.jpg",
                alt: "Looking down the landscaped walkway between the banks of tennis courts",
              }}
            />
          </Reveal>
        </div>
      </section>

      {/* Rates */}
      <section id="rates" className="tone-sand section-y" aria-labelledby="rates-title">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-6">
            <Eyebrow number="02">Membership Types &amp; Rates</Eyebrow>
            <h2 id="rates-title" className="max-w-2xl font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Individual, Couple &amp; <em className="headline-em">Family</em>
            </h2>
          </div>
          <MembershipRates memberships={memberships} />

          <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:gap-10">
            <h3 className="font-display text-h3 font-medium md:col-span-4">A Little More About Our Memberships</h3>
            <div className="grid gap-8 text-body text-fg-muted sm:grid-cols-2 md:col-span-8">
              <div className="flex flex-col gap-3">
                <p className="eyebrow text-fg-muted">Month-to-month</p>
                <p>
                  All Stone Creek Memberships are handled on a month-by-month basis, so there is no requirement that members
                  join for any particular length of time.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="eyebrow text-fg-muted">Fair pricing</p>
                <p>
                  It is our goal to protect the value of our memberships and treat our members with respect by ensuring fair
                  and consistent pricing across our membership base.
                </p>
              </div>
              <p className="text-small sm:col-span-2">
                Please note that some facilities, programs and services are age-restricted, details of which are provided
                in the Member Guide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* New Member Benefits */}
      <section id="benefits" className="tone-slate section-y" aria-labelledby="benefits-title">
        <div className="container-site flex flex-col gap-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading number="03"
             
              eyebrow="Welcome"
              id="benefits-title"
              title="New Member"
              emphasis="Benefits"
              intro="New members will enjoy various New Member Benefits, including an array of complimentary and discounted club services."
            />
            <p className="max-w-xs text-small text-fg-muted">
              The service package is doubled for Couple and Family memberships. Benefits expire — use them within 60 days
              of joining.
            </p>
          </div>
          <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-8">
            {newMemberBenefits.map((benefit, i) => (
              <Reveal
                as="li"
                key={benefit.title}
                delay={(i % 3) * 80}
                className={cn("flex flex-col gap-5", i < 2 ? "lg:col-span-3" : "lg:col-span-2")}
              >
                <div className="zoom-img relative aspect-[4/3] overflow-hidden bg-surface">
                  {benefit.image ? (
                    <Image
                      src={benefit.image.src}
                      alt={benefit.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`Photo placeholder: ${benefit.placeholder ?? benefit.title}`}
                      className="flex h-full items-end p-5"
                    >
                      <span className="eyebrow text-fg-muted">Photo to come</span>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-[auto_1fr] items-baseline gap-5 border-t border-line pt-5">
                  <span aria-hidden className="font-display text-h2 font-light tabular-nums text-em">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body-lg text-fg">{benefit.title}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Policies */}
      <section id="policies" className="tone-stone section-y" aria-labelledby="policies-title">
        <div className="container-site flex flex-col gap-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow number="04">From the Member Guide</Eyebrow>
              <h2 id="policies-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
                Good to <em className="headline-em">Know</em>
              </h2>
            </div>
            <div id="member-guide" className="flex scroll-mt-28 flex-col items-start gap-3 md:items-end">
              <Button variant="outline" href={MEMBER_GUIDE_PDF}>
                Download the Member Guide (PDF)
              </Button>
              <p className="text-small text-fg-muted">2026 Member Guide · PDF, 550 KB</p>
            </div>
          </div>
          <div className="grid gap-12 md:grid-cols-2 md:gap-10 xl:grid-cols-4">
            {policyNotes.map((note, i) => (
              <Reveal key={note.title} delay={i * 100} className="flex flex-col gap-4 border-t border-fg pt-6">
                <h3 className="font-display text-h3 font-medium">{note.title}</h3>
                {note.body.map((p) => (
                  <p key={p} className="text-body text-fg-muted">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>
          <p className="text-small text-fg-muted">
            Questions about any policy? Member Services can help —{" "}
            <a href={`tel:${site.phones.membership.tel}`} className="tabular-nums text-em underline underline-offset-4">
              {site.phones.membership.display}
            </a>
            .
          </p>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="tone-sand section-y" aria-labelledby="team-title">
        <div className="container-site flex flex-col gap-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-6">
              <Eyebrow number="05">Member Services</Eyebrow>
              <h2 id="team-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05]">
              Meet Our <em className="headline-em">Team</em>
            </h2>
            </div>
            <p className="max-w-md text-body text-fg-muted">
              Meet with our Member Services team to have all your questions answered.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4 lg:gap-x-6 xl:grid-cols-6">
            {memberServicesTeam.map((person, i) => (
              <Reveal as="li" key={person.name} delay={(i % 6) * 80} className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  {person.photo ? (
                    <Image
                      src={person.photo}
                      alt={`Portrait of ${person.name}`}
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 45vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`Photo placeholder: portrait of ${person.name}, ${person.title}`}
                      className="flex h-full items-end p-4"
                    >
                      <span className="eyebrow text-fg-muted">Photo to come</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-h3 font-medium leading-tight">{person.name}</h3>
                  <p className="text-small text-fg-muted">{person.title}</p>
                  {person.email && (
                    <a
                      href={`mailto:${person.email}`}
                      className="mt-2 w-fit text-small text-em underline underline-offset-4 hover:text-fg"
                    >
                      Contact {person.name.split(" ")[0]}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="tone-stone section-y" aria-labelledby="visit-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow number="06">Schedule a Visit</Eyebrow>
            <h2 id="visit-title" className="font-display text-[2.25rem] sm:text-[3.125rem] lg:text-[3.75rem] leading-[1.05] text-balance">
              Stop By for a <em className="headline-em">Tour</em>
            </h2>
            <p className="text-body-lg text-fg-muted">
              We invite you to visit Stone Creek for a tour! Meet with our Member Services team to have all your
              questions answered.
            </p>
            <p className="text-body text-fg-muted">
              Prefer to call?{" "}
              <a href={`tel:${site.phones.membership.tel}`} className="tabular-nums text-em underline underline-offset-4">
                {site.phones.membership.display}
              </a>
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <DemoForm emailOptIn form="interest" title="Schedule a visit" fields={visitFormFields} submitLabel="Request a Tour" />
          </div>
        </div>
      </section>
    </>
  );
}
