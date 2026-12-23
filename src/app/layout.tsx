import type { Metadata } from "next";
import localFont from "next/font/local";
import { AnalyticsConsent } from "@/components/ui/AnalyticsConsent";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { ToastProvider } from "@/components/ui/Toast";
import { localBusinessJsonLd, pageMeta, siteUrl } from "@/content/seo";
import "./globals.css";

/**
 * Self-hosted fonts (SIL Open Font License), served from this site — no request to Google
 * at build time or in the visitor's browser. Variable files, Latin subset (covers é, ’, —, ™).
 */
const cormorant = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "./fonts/cormorant-garamond-latin.woff2", weight: "300 500", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic-latin.woff2", weight: "300 500", style: "italic" },
  ],
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

/**
 * Copy font. The brand manual specifies Calibri / Calibri Bold. Calibri is licensed by
 * Microsoft and can't be served from a website, so the site serves Carlito — the open-source
 * (SIL OFL) font drawn to Calibri's exact metrics. Visitors who have Calibri installed see
 * Calibri itself (see --font-sans in globals.css); everyone else sees Carlito, same layout.
 * The bold file also answers weight 500, so "medium" text renders as Calibri Bold.
 */
const carlito = localFont({
  variable: "--font-carlito",
  src: [
    { path: "./fonts/carlito-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/carlito-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/carlito-latin-700.woff2", weight: "500 700", style: "normal" },
  ],
  display: "swap",
  fallback: ["Calibri", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

const home = pageMeta({
  title: "Stone Creek Club & Spa — Fitness, Tennis & Spa in Covington, LA",
  description:
    "The Northshore Sports Resort in Covington, LA: 19 lit courts, 80+ weekly classes, a full-service spa, two saltwater pools, a café and childcare.",
  path: "/",
  image: "/images/aerial-clubhouse-courts-dusk.jpg",
  imageAlt: "Aerial view of Stone Creek Club & Spa's clubhouse, pools and tennis courts at dusk in Covington, Louisiana",
});

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(siteUrl),
  title: {
    default: home.title,
    template: "%s · Stone Creek Club & Spa",
  },
  applicationName: "Stone Creek Club & Spa",
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${carlito.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="eyebrow sr-only z-[70] bg-slate-950 px-5 py-3 text-stone-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ToastProvider>
          <Nav />
          <main id="main" className="flex-1">
            {children}
          </main>
          {/* Slow hero loops from the first frame on a full page load, before React hydrates.
              Client-side navigations are covered by HeroLoop's own onLoadedMetadata/onPlay. */}
          <script
            dangerouslySetInnerHTML={{
              __html:
                "document.querySelectorAll('video.hero-loop[data-rate]').forEach(function(v){var r=+v.dataset.rate;v.defaultPlaybackRate=r;v.playbackRate=r;});",
            }}
          />
          <Footer />
          <AnalyticsConsent />
        </ToastProvider>
      </body>
    </html>
  );
}
