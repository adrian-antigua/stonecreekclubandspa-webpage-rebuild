/**
 * Google Analytics 4. The club wants analytics (answered 2026-12-23), behind a consent banner.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID in the hosting environment at launch. The club's existing GA4
 * property, read from the live HubSpot site on 2026-12-23, is G-KQHD1J7841: reuse it so history carries over.
 * GA4 only: the live site's Google Ads, Meta pixel, Tag Manager and HubSpot tracking are not carried over.
 * Left unset on the proof-of-concept copy so its visits never mix into the club's real data;
 * while unset, no banner shows, nothing loads, and the legal pages say no analytics is used.
 */
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export const analytics = {
  enabled: /^G-[A-Z0-9]+$/.test(measurementId),
  measurementId,
};
