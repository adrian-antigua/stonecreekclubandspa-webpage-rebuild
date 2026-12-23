/**
 * Google Analytics 4. The club wants analytics (answered 2026-12-23), behind a consent banner.
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID (e.g. "G-XXXXXXXXXX") in the hosting environment at launch.
 * Left unset on the proof-of-concept copy so its visits never mix into the club's real data;
 * while unset, no banner shows, nothing loads, and the legal pages say no analytics is used.
 */
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";

export const analytics = {
  enabled: /^G-[A-Z0-9]+$/.test(measurementId),
  measurementId,
};
