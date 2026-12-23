/**
 * Permanent redirects from every URL on the current HubSpot site
 * (www.stonecreekclubandspa.com/sitemap.xml, read 2026-12-12) to its home in the rebuild,
 * so search rankings and old links carry over at launch.
 *
 * Old URLs that already match a rebuild route (/group-fitness, /tennis, /spa, /membership,
 * /employment) need no entry. Fragments land on the matching section of the new page.
 */
type Redirect = { source: string; destination: string; permanent: true };

const map: Record<string, string> = {
  // About
  "/about-us": "/about",
  "/hours": "/about#hours",
  "/community_partners": "/about#community",
  "/donation_inquiries": "/about#community",
  "/sponsorships": "/about#community",
  "/events": "/about",
  "/updates": "/about#awards",

  // Membership
  "/membership-rates": "/membership#rates",
  "/guests": "/membership#policies",
  "/refer-friends": "/membership",
  "/app": "/membership",
  "/blackfriday": "/membership#rates",
  "/salutesoldiers": "/membership#rates",
  "/en-us/premier-club": "/membership",
  "/email-subs": "/contact",

  // Home
  "/amenities": "/#amenities",

  // Fitness (the rebuild splits it into /training and /group-fitness)
  "/fitness": "/training",
  "/fitness_pilates": "/training#pilates",
  "/fst": "/training#fst",
  "/personal_training": "/training#training",

  // Tennis
  "/adult-tennis": "/tennis#adult",
  "/jr-tennis": "/tennis#junior",
  "/pickleball": "/tennis#pickleball",
  "/meet-our-pros": "/tennis#pros",

  // Spa
  "/spa_parties": "/spa",

  // Kids
  "/kids-programs": "/kids",
  "/youth-fitness": "/kids#youth-fitness",
  "/pno": "/kids#parents-night-out",
  "/birthday-parties": "/kids#birthday-parties",

  // Café
  "/cafe-catering": "/cafe",
  "/menu": "/cafe#menu",
  "/catering": "/cafe#catering",
  "/cafe-and-catering/catering-1": "/cafe#catering",
  "/rentals": "/cafe#rentals",

  // Employment (application thank-you page)
  "/employment-2": "/employment",

  // Blog: no blog in the rebuild yet. Posts land on their closest page.
  "/stone-creek-club-spa-blog/new-shift-studio": "/training#shift",
  "/stone-creek-club-spa-blog/john-villani": "/about",
  "/stone-creek-club-spa-blog": "/",
  "/stone-creek-club-spa-blog/:slug*": "/",
};

export const legacyRedirects: Redirect[] = Object.entries(map).map(([source, destination]) => ({
  source,
  destination,
  permanent: true,
}));
