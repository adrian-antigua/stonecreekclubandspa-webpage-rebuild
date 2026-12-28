/**
 * Club events come from Perch, where staff manage them (club decision 2026-12-28): the Events page
 * reads Perch's public events feed on the server and renders it in the site's own design (no
 * iframe or Perch script in the visitor's browser). The result is cached for a few minutes, so an
 * event added in Perch shows up on the site shortly after without a redeploy.
 */
import { cacheLife } from "next/cache";

export const perch = {
  orgSlug: "stone-creek-club-spa",
  feedUrl: "https://perch-platform-api.onrender.com/public/events?orgSlug=stone-creek-club-spa",
  /** Perch's own events page, the fallback if the feed can't be read. */
  eventsPage: "https://app.perchteams.com/events/org/stone-creek-club-spa",
  /** Where Perch stores event images (next.config.ts allows it for next/image). */
  imageHost: "pub-1570333202da46649ec0050aecdcb724.r2.dev",
} as const;

export type ClubEvent = {
  id: string;
  occurrenceId: string;
  title: string;
  summary: string;
  description: string;
  /** YYYY-MM-DD in the club's time zone. */
  startDate: string;
  /** Perch's own formatting, in the club's time zone: "Thu, Dec 31", "9 AM – 11 AM". */
  date: string;
  time: string;
  full: string;
  imageUrl: string | null;
  cancelled: boolean;
  cancelReason: string | null;
  rsvpUrl: string | null;
  icsUrl: string | null;
  googleCalendarUrl: string | null;
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
/** Only plain https links from the feed reach the page. */
const httpsUrl = (v: unknown) => {
  const s = str(v);
  try {
    return s && new URL(s).protocol === "https:" ? s : null;
  } catch {
    return null;
  }
};
const imageUrl = (v: unknown) => {
  const s = httpsUrl(v);
  return s && new URL(s).hostname === perch.imageHost ? s : null;
};

function toEvent(raw: unknown): ClubEvent | null {
  if (!raw || typeof raw !== "object") return null;
  const e = raw as Record<string, unknown>;
  const display = (e.display ?? {}) as Record<string, unknown>;
  const rsvp = (e.rsvp ?? {}) as Record<string, unknown>;
  const title = str(e.title);
  const startDate = str(e.startDate);
  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(startDate) || e.past === true) return null;
  const rsvpMode = str(rsvp.mode);
  return {
    id: str(e.id) || title,
    occurrenceId: str(e.occurrenceId) || `${str(e.id)}-${startDate}`,
    title,
    summary: str(e.summary),
    description: str(e.description),
    startDate,
    date: str(display.date),
    time: str(display.time),
    full: str(display.full),
    imageUrl: imageUrl(e.imageUrl),
    cancelled: e.cancelled === true,
    cancelReason: str(e.cancelReason) || null,
    rsvpUrl: httpsUrl(rsvp.url) ?? (rsvpMode && rsvpMode !== "NONE" ? httpsUrl(e.detailsUrl) : null),
    icsUrl: httpsUrl(e.icsUrl),
    googleCalendarUrl: httpsUrl(e.googleCalendarUrl),
  };
}

/** Upcoming events, soonest first, or null if Perch couldn't be reached. */
export async function getUpcomingEvents(): Promise<ClubEvent[] | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(perch.feedUrl, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`Perch events feed returned ${res.status}`);
    const body = (await res.json()) as { events?: unknown };
    if (!Array.isArray(body.events)) throw new Error("Perch events feed had no events list");
    return body.events
      .map(toEvent)
      .filter((e): e is ClubEvent => e !== null)
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  } catch (err) {
    console.error("Could not load events from Perch:", err);
    return null;
  }
}

/** A repeating event shows once, with its later dates listed under it. */
export type EventGroup = { event: ClubEvent; moreDates: ClubEvent[] };

export function groupEvents(events: ClubEvent[]): { month: string; groups: EventGroup[] }[] {
  const byId = new Map<string, EventGroup>();
  for (const e of events) {
    const group = byId.get(e.id);
    if (group) group.moreDates.push(e);
    else byId.set(e.id, { event: e, moreDates: [] });
  }
  const months = new Map<string, EventGroup[]>();
  for (const g of byId.values()) {
    const [y, m] = g.event.startDate.split("-").map(Number);
    const month = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    months.set(month, [...(months.get(month) ?? []), g]);
  }
  return [...months].map(([month, groups]) => ({ month, groups }));
}

/** "2027-01-05" → { day: "5", month: "Jan", weekday: "Tue" } without time-zone drift. */
export function dateParts(startDate: string) {
  const [y, m, d] = startDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  const fmt = (o: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en-US", { ...o, timeZone: "UTC" });
  return { day: String(d), month: fmt({ month: "short" }), weekday: fmt({ weekday: "short" }) };
}
