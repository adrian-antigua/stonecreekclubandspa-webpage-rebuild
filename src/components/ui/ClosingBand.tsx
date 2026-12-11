import { site } from "@/content/site";
import { Button } from "./Button";

/** The sign-off band above every footer: tagline, statement, two actions. */
export function ClosingBand() {
  return (
    <section aria-label="Plan your visit" className="tone-slate-2 py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow flex items-center gap-4 text-fg-muted">
            <span aria-hidden className="h-px w-10 bg-rule" />
            {site.positioning}
          </p>
          <p className="mt-6 font-display text-[2.5rem] font-light leading-[1.02] text-fg sm:text-[3.75rem] lg:text-[4.75rem]">
            Your <em className="headline-em">Everyday Getaway.</em>
          </p>
        </div>
        <div className="flex flex-col gap-8 lg:items-end">
          <p className="max-w-sm text-body text-fg-muted lg:text-right">
            We invite you to visit Stone Creek Club &amp; Spa today. Once you’re here, you’ll understand why our members call
            Stone Creek their everyday getaway.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/membership#visit" size="lg">
              Schedule a Visit
            </Button>
            <Button href={site.memberLoginUrl} variant="outline" size="lg">
              Member Login
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
