import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { ToastProvider } from "@/components/ui/Toast";
import { localBusinessJsonLd, pageMeta, siteUrl } from "@/content/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const home = pageMeta({
  title: "Stone Creek Club & Spa — Fitness, Tennis & Spa in Covington, LA",
  description:
    "The Northshore Sports Resort in Covington, LA: 19 lit tennis and pickleball courts, 75+ weekly fitness classes, a full-service spa, two saltwater pools, café and childcare.",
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
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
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
        </ToastProvider>
      </body>
    </html>
  );
}
