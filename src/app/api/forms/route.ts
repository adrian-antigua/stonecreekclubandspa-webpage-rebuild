/**
 * Every site form posts here. The route validates the submission and, when forms are live,
 * forwards it to the club's form provider (HubSpot for now: see src/content/forms.ts). This is the
 * only file that knows about HubSpot, so moving to another provider later changes only this file.
 */
import { formsLive, hubspot, type SiteFormKey } from "@/content/forms";
import { siteUrl } from "@/content/seo";
import { referralSources, site, visitInterests } from "@/content/site";

const MAX_LEN = 500;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = { name: string; value: string };
type Rule = { required?: boolean; email?: boolean; options?: readonly string[] };

/** Allowed fields per form, with the HubSpot property each one maps to. */
const schemas: Record<SiteFormKey, Record<string, Rule & { to: string }>> = {
  interest: {
    firstName: { to: "firstname", required: true },
    lastName: { to: "lastname", required: true },
    email: { to: "email", required: true, email: true },
    phone: { to: "phone", required: true },
    interest: { to: "interest_form", options: visitInterests },
    referral: { to: "howd_you_hear_about_us", options: referralSources },
  },
};

function bad(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

async function submitToHubSpot(formGuid: string, fields: Field[], context: { pageUri: string; pageName: string }) {
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${hubspot.portalId}/${formGuid}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields: fields.map((f) => ({ objectTypeId: "0-1", ...f })), context }),
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (!res.ok) console.error(`HubSpot form ${formGuid} rejected the submission: ${res.status} ${await res.text()}`);
  return res.ok;
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return bad("Unreadable submission.");
  }

  const key = String(data.get("_form") ?? "");
  if (!Object.hasOwn(schemas, key)) return bad("Unknown form.");
  const schema = schemas[key as SiteFormKey];

  // Spam trap: a hidden field people never see. Bots that fill it get a quiet "ok".
  if (String(data.get("_company") ?? "").trim()) return Response.json({ ok: true });

  const fields: Field[] = [];
  for (const [name, rule] of Object.entries(schema)) {
    const value = String(data.get(name) ?? "").trim();
    if (value.length > MAX_LEN) return bad(`${name} is too long.`);
    if (!value) {
      if (rule.required) return bad(`${name} is required.`);
      continue;
    }
    if (rule.email && !EMAIL.test(value)) return bad("Enter a valid email address.");
    if (rule.options && !rule.options.includes(value)) return bad(`${name} has an unexpected value.`);
    fields.push({ name: rule.to, value });
  }

  if (!formsLive) return Response.json({ ok: true, demo: true });

  // Page context is shown on the HubSpot contact record. Keep it to this site's own pages.
  const page = String(data.get("_page") ?? "");
  const pageUri = page.startsWith("/") && !page.startsWith("//") ? new URL(page, siteUrl).href : "";
  const context = { pageUri, pageName: String(data.get("_title") ?? "").slice(0, 200) };

  const sent = await submitToHubSpot(hubspot.forms[key as SiteFormKey], fields, context);
  if (!sent) return bad(`We couldn’t send your request. Please call ${site.phones.main.display}.`, 502);

  // The optional "email me updates" box adds the visitor to the club's email signup form too.
  if (data.get("email_updates") === "Yes") {
    const signup = fields.filter((f) => ["firstname", "lastname", "email"].includes(f.name));
    await submitToHubSpot(hubspot.forms.emailSignup, signup, context);
  }

  return Response.json({ ok: true });
}
