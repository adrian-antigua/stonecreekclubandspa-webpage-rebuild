"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { analytics } from "@/content/analytics";

const STORAGE_KEY = "sc-analytics-consent";
const OPEN_EVENT = "sc:open-cookie-settings";
type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Loads Google Analytics 4. Called only after the visitor accepts. */
function loadAnalytics(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/** Removes Google Analytics cookies set on this domain (used when consent is withdrawn). */
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/** Footer link that reopens the banner so a visitor can change their answer. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!analytics.enabled) return null;
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie settings
    </button>
  );
}

/**
 * Cookie consent for analytics. Nothing is loaded and no analytics cookie is set until the
 * visitor chooses "Accept". "Decline" is as easy as "Accept". The choice is kept in this
 * browser's local storage. Renders nothing when no GA4 measurement ID is configured.
 */
export function AnalyticsConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analytics.enabled) return;
    const saved = localStorage.getItem(STORAGE_KEY) as Choice | null;
    if (saved === "granted") loadAnalytics(analytics.measurementId);
    // Reading saved consent from localStorage after mount is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    else if (saved !== "denied") setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const choose = useCallback((choice: Choice) => {
    const previous = localStorage.getItem(STORAGE_KEY);
    localStorage.setItem(STORAGE_KEY, choice);
    setOpen(false);
    if (choice === "granted") loadAnalytics(analytics.measurementId);
    else {
      clearAnalyticsCookies();
      // Analytics already running on this page can only be stopped by a reload.
      if (previous === "granted") window.location.reload();
    }
  }, []);

  if (!analytics.enabled || !open) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="tone-slate fixed inset-x-0 bottom-0 z-[60] border-t border-line shadow-[0_-20px_40px_-20px_rgb(31_44_54/0.6)]"
    >
      <div className="container-site flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <p className="max-w-3xl text-small text-fg-muted">
          With your permission, we use Google Analytics cookies to understand how visitors use this site so we can
          improve it. We don’t use advertising cookies. You can change your choice any time under “Cookie settings” at
          the bottom of the page.{" "}
          <Link href="/cookies" className="text-em underline underline-offset-4 hover:text-fg">
            Cookie Policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="eyebrow border border-fg/40 px-6 py-3 text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="eyebrow border border-accent bg-accent px-6 py-3 text-on-accent transition-colors hover:bg-transparent hover:text-accent"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
