import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Hero } from "@/components/ui/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { dateParts, getUpcomingEvents, groupEvents, perch, type ClubEvent, type EventGroup } from "@/content/events";
import { pageMeta } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Events in Covington, LA",
  description:
    "Upcoming events at Stone Creek Club & Spa in Covington, LA: holiday hours, tennis clinics, Parents’ Night Out and more.",
  path: "/events",
  image: "/images/event-lawn-reception.jpg",
  imageAlt: "An evening reception on the lawn at Stone Creek Club & Spa",
});

const linkClass = "link-grow text-small text-fg-muted hover:text-fg";

export default function EventsPage() {
  return (
    <>
      <Hero
        size="page"
        eyebrow="Stone Creek Club & Spa"
        title="Club"
        emphasis="Events."
        poster={{
          src: "/images/event-lawn-reception.jpg",
          alt: "An evening reception on the lawn at Stone Creek Club & Spa",
        }}
        scrollTo="#events"
      />

      <section id="events" className="tone-stone section-y scroll-mt-8" aria-label="Upcoming events">
        <div className="container-site flex flex-col gap-20">
          <Suspense fallback={<p className="text-body text-fg-muted">Loading events…</p>}>
            <EventList />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function EventList() {
  const events = await getUpcomingEvents();

  if (!events || events.length === 0) {
    return (
      <div className="flex max-w-2xl flex-col gap-6">
        <p className="font-display text-h3 text-fg">
          {events ? "There are no upcoming events right now." : "Our events calendar couldn’t load right now."}
        </p>
        <p className="text-body text-fg-muted">
          {events ? "Check back soon, or call " : "Please see the full calendar, or call "}
          <a href={`tel:${site.phones.main.tel}`} className="text-em underline underline-offset-4 hover:text-fg">
            {site.phones.main.display}
          </a>
          .
        </p>
        {!events && (
          <Button href={perch.eventsPage} variant="outline" className="w-fit">
            Events Calendar
          </Button>
        )}
      </div>
    );
  }

  return groupEvents(events).map(({ month, groups }, mi) => (
    <div key={month} className="flex flex-col gap-8">
      <Eyebrow as="h2" number={String(mi + 1).padStart(2, "0")}>
        {month}
      </Eyebrow>
      <ul className="border-t border-line">
        {groups.map((group) => (
          <EventRow key={group.event.occurrenceId} group={group} />
        ))}
      </ul>
    </div>
  ));
}

function EventRow({ group: { event, moreDates } }: { group: EventGroup }) {
  const { day, month, weekday } = dateParts(event.startDate);
  const showDescription = event.description && event.description !== event.summary;

  return (
    <li className="border-b border-line py-10 md:py-12">
      <Reveal className="grid gap-6 md:grid-cols-12 md:gap-10">
        {/* Date */}
        <p className="flex items-baseline gap-3 md:col-span-2 md:flex-col md:gap-1" aria-hidden>
          <span className="eyebrow text-em">{month}</span>
          <span className="font-display text-[3rem] leading-none md:text-[4rem] font-light [font-variant-numeric:lining-nums_tabular-nums] text-fg">{day}</span>
          <span className="eyebrow text-fg-muted">{weekday}</span>
        </p>

        {/* Details */}
        <div className="flex flex-col gap-4 md:col-span-6">
          {event.cancelled && <p className="eyebrow text-error">Cancelled{event.cancelReason ? `: ${event.cancelReason}` : ""}</p>}
          <h3 className={`font-display text-h2 font-normal text-balance text-fg ${event.cancelled ? "line-through" : ""}`}>
            {event.title}
          </h3>
          <p className="eyebrow text-fg-muted">{event.full || `${event.date} · ${event.time}`}</p>
          {event.summary && <p className="text-body-lg text-fg-muted">{event.summary}</p>}
          {showDescription && (
            <details className="group border-t border-line pt-4">
              <summary className="eyebrow w-fit cursor-pointer list-none text-fg marker:hidden hover:text-em">
                <span className="group-open:hidden">Details +</span>
                <span className="hidden group-open:inline">Hide details −</span>
              </summary>
              <p className="mt-4 whitespace-pre-line text-body text-fg-muted">{event.description}</p>
            </details>
          )}
          {moreDates.length > 0 && <MoreDates dates={moreDates} />}
          {!event.cancelled && <EventActions event={event} />}
        </div>

        {/* Flyer */}
        {event.imageUrl && (
          <div className="relative aspect-video overflow-hidden bg-surface md:col-span-4">
            <Image
              src={event.imageUrl}
              alt={`Flyer for ${event.title}`}
              fill
              sizes="(min-width: 768px) 33vw, 90vw"
              className="object-cover"
            />
          </div>
        )}
      </Reveal>
    </li>
  );
}

function MoreDates({ dates }: { dates: ClubEvent[] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="eyebrow text-fg">Also on</p>
      <ul className="flex flex-col gap-1 text-body text-fg-muted">
        {dates.map((d) => (
          <li key={d.occurrenceId}>{d.full || `${d.date} · ${d.time}`}</li>
        ))}
      </ul>
    </div>
  );
}

function EventActions({ event }: { event: ClubEvent }) {
  if (!event.rsvpUrl && !event.googleCalendarUrl && !event.icsUrl) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
      {event.rsvpUrl && (
        <Button href={event.rsvpUrl} aria-label={`RSVP for ${event.title} (opens in a new tab)`}>
          RSVP
        </Button>
      )}
      {(event.googleCalendarUrl || event.icsUrl) && (
        <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="eyebrow text-fg-muted">Add to calendar</span>
          {event.googleCalendarUrl && (
            <a href={event.googleCalendarUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Google
            </a>
          )}
          {event.icsUrl && (
            <a href={event.icsUrl} className={linkClass}>
              Apple / Outlook
            </a>
          )}
        </p>
      )}
    </div>
  );
}
