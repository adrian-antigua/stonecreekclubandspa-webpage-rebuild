import type { FormField } from "@/components/ui/DemoForm";
import { referralSources, visitInterests } from "./site";

/**
 * Website forms are emailed to club staff (club decision 2026-12-28: the club is leaving HubSpot
 * altogether). Every form posts to our own /api/forms route, the only code that knows how
 * submissions are delivered, so adding a destination later (for example a submission tracker)
 * changes src/app/api/forms/route.ts, not the pages.
 *
 * Nothing is sent until NEXT_PUBLIC_FORMS_LIVE=true is set in the hosting environment (at launch),
 * so the proof-of-concept copy never emails test entries to staff. Delivery settings (email-service
 * key, sender, recipients) are server-only environment variables: see README.md.
 */
export const formsLive = process.env.NEXT_PUBLIC_FORMS_LIVE === "true";

/** Forms /api/forms accepts. */
export type SiteFormKey = "interest" | "employment";

/** Résumé uploads: the host caps a request at 4.5 MB, so the file stays at 4 MB or less. */
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;

/**
 * Text-message consent stays off for launch: no SMS provider has been chosen, so nothing could
 * send the texts. Turn it back on with the SMS provider.
 */
export const smsOptIn = !formsLive;

/** Field labels match the live "Request More Information About Memberships" form. */
export const visitFormFields: FormField[] = [
  { type: "text", name: "firstName", label: "First Name", required: true, half: true, autoComplete: "given-name" },
  { type: "text", name: "lastName", label: "Last Name", required: true, half: true, autoComplete: "family-name" },
  { type: "email", name: "email", label: "Email", required: true, half: true, autoComplete: "email" },
  { type: "tel", name: "phone", label: "Phone number", required: true, half: true, autoComplete: "tel" },
  { type: "select", name: "interest", label: "Let Us Know Your Interests!", options: visitInterests, half: true },
  { type: "select", name: "referral", label: "How'd You Hear About Us?", options: referralSources, half: true },
];
