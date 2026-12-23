"use client";

import { useEffect, useId, useState } from "react";
import { hubspot } from "@/content/forms";
import { site } from "@/content/site";

declare global {
  interface Window {
    hbspt?: { forms: { create: (options: Record<string, unknown>) => void } };
  }
}

const SCRIPT_SRC = "https://js.hsforms.net/forms/embed/v2.js";
let scriptPromise: Promise<void> | null = null;

function loadScript() {
  if (window.hbspt) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("HubSpot form script failed to load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/**
 * Embeds one of the club's HubSpot forms, with HubSpot's own styling turned off so the site's
 * `.hs-embed` styles (globals.css) apply. Used for the employment application, whose résumé upload
 * only HubSpot's own form can accept.
 */
export function HubSpotForm({ formId, title }: { formId: string; title: string }) {
  const target = `hs-form-${useId().replace(/:/g, "")}`;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadScript()
      .then(() => {
        const el = document.getElementById(target);
        if (cancelled || !el || !window.hbspt) return;
        el.innerHTML = "";
        window.hbspt.forms.create({
          region: hubspot.region,
          portalId: hubspot.portalId,
          formId,
          target: `#${target}`,
          css: "",
          cssClass: "hs-embed-form",
        });
      })
      // A blocked or failed script leaves a way to apply instead of an empty space.
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [formId, target]);

  return (
    <div role="region" aria-label={title} className="hs-embed">
      <div id={target}>
        {!failed && <p className="text-small text-fg-muted">Loading the application…</p>}
      </div>
      {failed && (
        <p className="text-body text-fg-muted">
          The application form couldn’t load. Please call{" "}
          <a href={`tel:${site.phones.main.tel}`} className="tabular-nums text-em underline underline-offset-4">
            {site.phones.main.display}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${site.email}`} className="text-em underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}
    </div>
  );
}
