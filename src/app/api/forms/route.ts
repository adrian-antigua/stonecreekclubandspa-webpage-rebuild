/**
 * Every site form posts here. The route checks the submission against the form's own field list
 * and, when forms are live, emails it to club staff through Resend (https://resend.com). This is
 * the only file that knows how submissions are delivered, so changing or adding a destination later
 * changes only this file.
 *
 * Server-only environment variables (set in Vercel, Production, at launch):
 *   RESEND_API_KEY        the email service key (secret)
 *   FORMS_FROM            sender, on a domain verified in Resend, e.g. "Stone Creek Website <forms@…>"
 *   FORMS_TO_INTEREST     comma-separated staff addresses for Schedule a Visit requests
 *   FORMS_TO_EMPLOYMENT   comma-separated staff addresses for employment applications
 */
import type { FormField } from "@/components/ui/DemoForm";
import { applicationFields } from "@/content/employment";
import { RESUME_MAX_BYTES, formsLive, visitFormFields, type SiteFormKey } from "@/content/forms";
import { siteUrl } from "@/content/seo";
import { site } from "@/content/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FAILED = `We couldn’t send your request. Please call ${site.phones.main.display}.`;

type FormSpec = {
  /** Subject line before the sender's name. */
  subject: string;
  fields: FormField[];
  /** Short labels for the staff email where the on-page label is a long statement. */
  shortLabels?: Record<string, string>;
  recipientsVar: "FORMS_TO_INTEREST" | "FORMS_TO_EMPLOYMENT";
};

const forms: Record<SiteFormKey, FormSpec> = {
  interest: {
    subject: "Website: Schedule a Visit request",
    fields: [...visitFormFields, { type: "consent", name: "email_updates", label: "Wants email updates" }],
    recipientsVar: "FORMS_TO_INTEREST",
  },
  employment: {
    subject: "Website: Employment application",
    fields: applicationFields,
    shortLabels: {
      eeo_ack: "Read and understood the EEO disclosure",
      certify: "Certified the application is true, and authorized background check and drug testing",
    },
    recipientsVar: "FORMS_TO_EMPLOYMENT",
  },
};

type Row = { label: string; value: string };
type Attachment = { filename: string; content: string };

function bad(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Résumés must really be PDF or Word files, not just named like one. */
function looksLikeDocument(bytes: Uint8Array, ext: string) {
  const starts = (...sig: number[]) => sig.every((b, i) => bytes[i] === b);
  if (ext === "pdf") return starts(0x25, 0x50, 0x44, 0x46); // %PDF
  if (ext === "docx") return starts(0x50, 0x4b, 0x03, 0x04); // zip container
  if (ext === "doc") return starts(0xd0, 0xcf, 0x11, 0xe0); // legacy Office
  return false;
}

/** Validates one field. Returns its email row, an attachment, or an error message. */
async function readField(
  field: FormField,
  data: FormData,
  label: string,
): Promise<{ row?: Row; attachment?: Attachment; error?: string }> {
  if (field.type === "file") {
    const file = data.get(field.name);
    if (!(file instanceof File) || file.size === 0) return field.required ? { error: `${field.label} is required.` } : {};
    if (file.size > RESUME_MAX_BYTES) return { error: "Please attach a file of 4 MB or less." };
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!looksLikeDocument(bytes, ext)) return { error: "Please attach a PDF or Word document." };
    const base = (data.get("firstname") ?? data.get("firstName") ?? "applicant") + "-" + (data.get("lastname") ?? data.get("lastName") ?? "");
    const filename = `${String(base).replace(/[^\w-]+/g, "-").slice(0, 60)}-resume.${ext}`;
    return { row: { label, value: `Attached (${file.name.slice(0, 120)})` }, attachment: { filename, content: Buffer.from(bytes).toString("base64") } };
  }

  if (field.type === "checkboxes") {
    const values = data.getAll(field.name).map((v) => String(v));
    if (values.some((v) => !field.options.includes(v))) return { error: `${field.label} has an unexpected value.` };
    if (field.required && values.length === 0) return { error: `${field.label}: choose at least one.` };
    return values.length ? { row: { label, value: values.join(", ") } } : {};
  }

  const value = String(data.get(field.name) ?? "").trim();
  if (field.type === "consent") {
    if (value && value !== "Yes") return { error: `${field.label} has an unexpected value.` };
    if (field.required && !value) return { error: "Please check the required boxes." };
    return { row: { label, value: value ? "Yes" : "No" } };
  }
  if (value.length > (field.type === "textarea" ? 5000 : 500)) return { error: `${field.label} is too long.` };
  if (!value) return field.required ? { error: `${field.label} is required.` } : {};
  if (field.type === "email" && !EMAIL.test(value)) return { error: "Enter a valid email address." };
  if (field.type === "select" && !field.options.includes(value)) return { error: `${field.label} has an unexpected value.` };
  return { row: { label, value } };
}

async function sendEmail(spec: FormSpec, rows: Row[], attachments: Attachment[], replyTo: string, name: string, page: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM;
  const to = (process.env[spec.recipientsVar] ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || !from || to.length === 0) {
    console.error(`Form email not configured: set RESEND_API_KEY, FORMS_FROM and ${spec.recipientsVar}.`);
    return false;
  }

  const sentFrom = page ? `Sent from ${page}` : "Sent from the website";
  const text = [...rows.map((r) => `${r.label}\n${r.value}\n`), sentFrom].join("\n");
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      (r) =>
        `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd;color:#555;width:220px">${escapeHtml(r.label)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(r.value)}</td></tr>`,
    )
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#777">${escapeHtml(sentFrom)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: replyTo,
      subject: `${spec.subject}: ${name}`.slice(0, 200),
      text,
      html,
      ...(attachments.length ? { attachments } : {}),
    }),
    signal: AbortSignal.timeout(15_000),
  }).catch((err: unknown) => {
    console.error("Form email failed:", err);
    return null;
  });
  if (res && !res.ok) console.error(`Form email rejected: ${res.status} ${await res.text()}`);
  return Boolean(res?.ok);
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return bad("Unreadable submission.");
  }

  const key = String(data.get("_form") ?? "");
  if (!Object.hasOwn(forms, key)) return bad("Unknown form.");
  const spec = forms[key as SiteFormKey];

  // Spam trap: a hidden field people never see. Bots that fill it get a quiet "ok".
  if (String(data.get("_company") ?? "").trim()) return Response.json({ ok: true });

  const rows: Row[] = [];
  const attachments: Attachment[] = [];
  for (const field of spec.fields) {
    const label = spec.shortLabels?.[field.name] ?? field.label;
    const result = await readField(field, data, label);
    if (result.error) return bad(result.error);
    if (result.row) rows.push(result.row);
    if (result.attachment) attachments.push(result.attachment);
  }

  if (!formsLive) return Response.json({ ok: true, demo: true });

  const first = String(data.get("firstName") ?? data.get("firstname") ?? "").trim();
  const last = String(data.get("lastName") ?? data.get("lastname") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  // Name the page it came from, but only this site's own pages.
  const path = String(data.get("_page") ?? "");
  const page = path.startsWith("/") && !path.startsWith("//") ? new URL(path, siteUrl).href : "";

  const sent = await sendEmail(spec, rows, attachments, email, `${first} ${last}`.trim(), page);
  if (!sent) return bad(FAILED, 502);
  return Response.json({ ok: true });
}
