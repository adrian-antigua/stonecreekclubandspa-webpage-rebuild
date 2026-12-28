/**
 * Search setup: canonical domain and the structured data Google reads for local results.
 * Facts come from site.ts (reference/content.md). Coordinates are from the club's own
 * Google Maps embed. The towns are the Northshore communities within about 10 miles.
 */
import { hours, site, social } from "./site";

/** The live domain. Canonical URLs, the sitemap and share links all use it. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stonecreekclubandspa.com").replace(/\/$/, "");

export const geo = { latitude: 30.451875, longitude: -90.1424528 };

/** Communities within ~10 miles of 1201 Ochsner Blvd. */
export const nearbyTowns = ["Covington", "Mandeville", "Madisonville", "Abita Springs"];

const DAYS = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" } as const;

/** "4:45 AM" → "04:45" */
function to24(t: string) {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

/** Expands "Monday – Thursday", "Monday & Tuesday", "Friday" into day names. */
function expandDays(label: string): string[] {
  const order = Object.values(DAYS);
  const parts = label.split(/\s*[–-]\s*/);
  if (parts.length === 2) {
    const a = order.indexOf(parts[0].trim() as (typeof order)[number]);
    const b = order.indexOf(parts[1].trim() as (typeof order)[number]);
    if (a >= 0 && b >= a) return order.slice(a, b + 1);
  }
  return label.split(/\s*&\s*/).map((d) => d.trim()).filter((d) => order.includes(d as (typeof order)[number]));
}

function openingHours(venueId: string) {
  const venue = hours.find((h) => h.id === venueId);
  if (!venue) return [];
  return venue.rows.flatMap((r) => {
    // Café weekend rows list counter + kitchen; the counter opens first.
    const range = r.hours.replace(/^Counter\s*/, "").split("·")[0];
    const [open, close] = range.split(/\s*–\s*/).map(to24);
    if (!open || !close) return [];
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: expandDays(r.days).map((d) => `https://schema.org/${d}`),
        opens: open,
        closes: close,
      },
    ];
  });
}

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.state,
  postalCode: site.address.zip,
  addressCountry: "US",
};

const areaServed = [
  ...nearbyTowns.map((name) => ({ "@type": "City", name: `${name}, LA` })),
  {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", ...geo },
    geoRadius: 16093, // 10 miles, in meters
  },
];

const clubId = `${siteUrl}/#club`;

/** HealthClub (a LocalBusiness) with the spa, tennis complex and café as departments. */
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HealthClub", "SportsActivityLocation"],
      "@id": clubId,
      name: site.name,
      alternateName: site.positioning,
      slogan: site.tagline,
      description:
        "The Northshore Sports Resort in Covington, Louisiana: 19 lit tennis and pickleball courts, two saltwater pools, 80+ weekly fitness classes, a full-service spa, a café and childcare. Open since 2009.",
      url: siteUrl,
      logo: `${siteUrl}/brand/logo-horizontal-color.png`,
      image: [`${siteUrl}/images/aerial-clubhouse-courts-dusk.jpg`],
      telephone: site.phones.main.tel,
      email: site.email,
      foundingDate: String(site.opened),
      address,
      geo: { "@type": "GeoCoordinates", ...geo },
      hasMap: "https://maps.google.com/?cid=12229701171206731653",
      areaServed,
      openingHoursSpecification: openingHours("club"),
      sameAs: social.map((s) => s.href),
      amenityFeature: [
        "Clay tennis courts",
        "Hard tennis courts",
        "Pickleball courts",
        "Saltwater lap pool",
        "Resort pool",
        "Group fitness studios",
        "Pilates Reformer studio",
        "Childcare",
        "Cold plunge",
        "Wet sauna",
      ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
      department: [
        {
          "@type": "DaySpa",
          "@id": `${siteUrl}/spa#spa`,
          name: "The Spa at Stone Creek",
          url: `${siteUrl}/spa`,
          telephone: site.phones.spa.tel,
          address,
          geo: { "@type": "GeoCoordinates", ...geo },
          areaServed,
          openingHoursSpecification: openingHours("spa"),
        },
        {
          "@type": "TennisComplex",
          "@id": `${siteUrl}/tennis#tennis`,
          name: "Stone Creek Tennis & Pickleball",
          url: `${siteUrl}/tennis`,
          telephone: site.phones.main.tel,
          address,
          geo: { "@type": "GeoCoordinates", ...geo },
          areaServed,
        },
        {
          "@type": "CafeOrCoffeeShop",
          "@id": `${siteUrl}/cafe#cafe`,
          name: "The Café at Stone Creek",
          url: `${siteUrl}/cafe`,
          telephone: site.phones.cafe.tel,
          address,
          openingHoursSpecification: openingHours("cafe"),
        },
        {
          "@type": "ChildCare",
          "@id": `${siteUrl}/kids#pebble-creek`,
          name: "Pebble Creek",
          url: `${siteUrl}/kids`,
          telephone: site.phones.childcare.tel,
          address,
          openingHoursSpecification: openingHours("pebble-creek"),
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      publisher: { "@id": clubId },
    },
  ],
};

/** Public pages for the sitemap, most important first. */
export const sitemapPages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/membership", priority: 0.9 },
  { path: "/training", priority: 0.9 },
  { path: "/group-fitness", priority: 0.9 },
  { path: "/tennis", priority: 0.9 },
  { path: "/spa", priority: 0.9 },
  { path: "/kids", priority: 0.8 },
  { path: "/cafe", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/events", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/employment", priority: 0.4 },
  { path: "/accessibility", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/cookies", priority: 0.2 },
];

type PageMetaInput = {
  /** Page part of the <title>; the layout appends " · Stone Creek Club & Spa". */
  title: string;
  description: string;
  path: string;
  /** Share image from /public, e.g. the page's hero photo. */
  image: string;
  imageAlt: string;
};

/** Title, description, canonical URL and share preview for one page. */
export function pageMeta({ title, description, path, image, imageAlt }: PageMetaInput) {
  const fullTitle = `${title} · ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: "en_US",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image" as const, title: fullTitle, description, images: [image] },
  };
}
