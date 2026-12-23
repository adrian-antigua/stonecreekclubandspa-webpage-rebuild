import type { FormField } from "@/components/ui/DemoForm";
import { referralSources, visitInterests } from "./site";

/**
 * Website forms go to the club's HubSpot account for now (club decision 2026-12-23); the club plans
 * to move off HubSpot, so every form posts to our own /api/forms route and only that route knows
 * about HubSpot. Swapping providers later means changing src/app/api/forms/route.ts, not the pages.
 *
 * Nothing is forwarded until NEXT_PUBLIC_FORMS_LIVE=true is set in the hosting environment (at
 * launch), so the proof-of-concept copy never puts test entries into the club's CRM.
 * The IDs below are public: they appear in the live site’s HubSpot embed code.
 */
export const formsLive = process.env.NEXT_PUBLIC_FORMS_LIVE === "true";

export const hubspot = {
  portalId: "47960829",
  region: "na1",
  forms: {
    /** "Request More Information About Memberships": firstname, lastname, email, phone, interest_form, howd_you_hear_about_us. */
    interest: "3c309c43-ca0d-4d7b-9c70-549ef93ad94b",
    /** Homepage email signup: firstname, lastname, email. Used when the optional email box is ticked. */
    emailSignup: "ab67f617-5960-482e-a226-6ddf260d4c2a",
    /** Employment Application (includes a résumé upload, so it is embedded rather than posted). */
    employment: "ca294383-ece7-4721-95a0-19223b94fce6",
  },
} as const;

/** Forms our own route accepts. The employment application is HubSpot's embed, not one of these. */
export type SiteFormKey = "interest";

/**
 * Text-message consent stays off while forms go to HubSpot: its forms have no field to record that
 * consent, and no SMS provider has been chosen. Turn it back on with the SMS provider.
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
