"use client";

import { useId, useState, type FormEvent } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { RESUME_MAX_BYTES, formsLive, smsOptIn, type SiteFormKey } from "@/content/forms";
import { site } from "@/content/site";
import { Button } from "./Button";
import { useToast } from "./Toast";

export const DEMO_MESSAGE = "Demo mode: this form isn't connected yet.";
const SENT_MESSAGE = "Thank you. Your request was sent, and we’ll be in touch soon.";
const FAILED_MESSAGE = `Sorry, your request didn’t go through. Please try again or call ${site.phones.main.display}.`;

type BaseField = { name: string; label: string; required?: boolean; half?: boolean };

export type FormField =
  | (BaseField & { type: "text" | "email" | "tel"; autoComplete?: string })
  | (BaseField & { type: "textarea"; rows?: number })
  | (BaseField & { type: "select"; options: string[] })
  /** Several boxes sharing one name; "required" means at least one checked. */
  | (BaseField & { type: "checkboxes"; options: string[] })
  /** A single agreement box; the label is the statement being agreed to. */
  | (BaseField & { type: "consent"; policyLinks?: boolean })
  | (BaseField & { type: "file"; accept?: string });

type DemoFormProps = {
  fields: FormField[];
  submitLabel: string;
  /** Names the form for assistive tech. */
  title: string;
  className?: string;
  /** Adds an optional, unchecked "email me updates" box (marketing consent is never assumed). */
  emailOptIn?: boolean;
  /**
   * Which form this is, for /api/forms (which emails it to club staff once forms are live).
   * Leave out for a form that is only a demo; it then sends nothing.
   */
  form?: SiteFormKey;
};

const EMAIL_OPT_IN: FormField = {
  type: "consent",
  name: "email_updates",
  label: "Yes, send me news, events and offers from Stone Creek by email. You can unsubscribe at any time.",
};

/**
 * Text-message consent (TCPA): optional, unchecked, separate from every other box, and added to
 * any form that asks for a phone number. Wording is a draft for the club's counsel to confirm.
 */
const SMS_OPT_IN: FormField = {
  type: "consent",
  name: "sms_consent",
  policyLinks: true,
  label:
    "Yes, Stone Creek Club & Spa may send me recurring automated text messages at the mobile number above, including replies to this request and club news and offers. Consent is not a condition of membership or any purchase. Message frequency varies. Message and data rates may apply. Reply STOP to cancel or HELP for help.",
};

const inputClass =
  "w-full rounded-[2px] border border-line bg-bg px-4 py-3 text-body text-fg transition-colors placeholder:text-fg-muted/70 hover:border-fg/50 focus-visible:border-em aria-[invalid=true]:border-error";

export function DemoForm({ fields: baseFields, submitLabel, title, className, emailOptIn = false, form: formKey }: DemoFormProps) {
  const live = formsLive && Boolean(formKey);
  const hasPhone = smsOptIn && baseFields.some((f) => f.type === "tel");
  const fields = [...baseFields, ...(emailOptIn ? [EMAIL_OPT_IN] : []), ...(hasPhone ? [SMS_OPT_IN] : [])];
  const { showToast } = useToast();
  const formId = useId();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      if (field.type === "checkboxes" || field.type === "consent") {
        const boxes = form.querySelectorAll<HTMLInputElement>(`input[name="${field.name}"]`);
        if (field.required && ![...boxes].some((b) => b.checked))
          nextErrors[field.name] = field.type === "consent" ? "Please check this box to continue." : "Choose at least one.";
        continue;
      }
      const el = form.elements.namedItem(field.name) as HTMLInputElement | null;
      if (!el) continue;
      if (field.type === "file") {
        const file = el.files?.[0];
        if (field.required && !file) nextErrors[field.name] = `${field.label} is required.`;
        else if (file && file.size > RESUME_MAX_BYTES) nextErrors[field.name] = "Please attach a file of 4 MB or less.";
        continue;
      }
      if (field.required && !el.value.trim()) nextErrors[field.name] = `${field.label} is required.`;
      else if (field.type === "email" && el.value && !el.validity.valid) nextErrors[field.name] = "Enter a valid email address.";
    }
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    if (!formKey) {
      showToast(DEMO_MESSAGE);
      return;
    }
    setSubmitting(true);
    let message = FAILED_MESSAGE;
    try {
      const data = new FormData(form);
      data.set("_form", formKey);
      data.set("_page", window.location.pathname);
      data.set("_title", document.title);
      const res = await fetch("/api/forms", { method: "POST", body: data });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; demo?: boolean; error?: string };
      if (body.ok) {
        message = body.demo ? DEMO_MESSAGE : SENT_MESSAGE;
        if (!body.demo) form.reset();
      } else if (body.error) message = body.error;
    } catch {
      // Network failure: keep FAILED_MESSAGE.
    } finally {
      setSubmitting(false);
      showToast(message);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label={title} className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {/* Spam trap: hidden from people and assistive tech; bots that fill it are ignored. */}
      <div aria-hidden className="absolute -left-[10000px] size-px overflow-hidden">
        <label>
          Company
          <input type="text" name="_company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {fields.map((field) => {
        const id = `${formId}-${field.name}`;
        const errorId = `${id}-error`;
        const error = errors[field.name];
        const shared = {
          id,
          name: field.name,
          required: field.required,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        };
        const errorText = error && (
          <p id={errorId} className="text-small text-error">
            {error}
          </p>
        );
        if (field.type === "consent") {
          return (
            <div key={field.name} className="flex flex-col gap-2 sm:col-span-2">
              <label htmlFor={id} className="flex items-start gap-4 text-small text-fg-muted">
                <input
                  {...shared}
                  type="checkbox"
                  value="Yes"
                  className="mt-1 size-4 shrink-0 accent-[var(--color-em)]"
                />
                <span>
                  {field.label}
                  {field.policyLinks && (
                    <>
                      {" "}See our{" "}
                      <Link href="/privacy#text-messages" className="text-em underline underline-offset-4 hover:text-fg">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link href="/terms#text-messages" className="text-em underline underline-offset-4 hover:text-fg">
                        Terms
                      </Link>
                      .
                    </>
                  )}
                  {field.required && (
                    <span aria-hidden className="text-em">
                      {" "}*
                    </span>
                  )}
                </span>
              </label>
              {errorText}
            </div>
          );
        }
        if (field.type === "checkboxes") {
          return (
            <fieldset
              key={field.name}
              aria-describedby={error ? errorId : undefined}
              className={cn("flex flex-col gap-3", !field.half && "sm:col-span-2")}
            >
              <legend className="eyebrow mb-3 text-fg-muted">
                {field.label}
                {field.required && (
                  <span aria-hidden className="text-em">
                    {" "}*
                  </span>
                )}
              </legend>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {field.options.map((o) => (
                  <label key={o} className="flex items-center gap-3 text-body text-fg">
                    <input type="checkbox" name={field.name} value={o} className="size-4 accent-[var(--color-em)]" />
                    {o}
                  </label>
                ))}
              </div>
              {errorText}
            </fieldset>
          );
        }
        return (
          <div key={field.name} className={cn("flex flex-col gap-2", !field.half && "sm:col-span-2")}>
            <label htmlFor={id} className="eyebrow text-fg-muted">
              {field.label}
              {field.required && (
                <span aria-hidden className="text-em">
                  {" "}*
                </span>
              )}
            </label>
            {field.type === "textarea" ? (
              <textarea {...shared} rows={field.rows ?? 4} className={inputClass} />
            ) : field.type === "select" ? (
              <select {...shared} defaultValue="" className={cn(inputClass, "appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238c857b' stroke-width='1.5'/%3E%3C/svg%3E\")" }}>
                <option value="" disabled>
                  Select one
                </option>
                {field.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : field.type === "file" ? (
              <input
                {...shared}
                type="file"
                accept={field.accept}
                className={cn(inputClass, "file:eyebrow file:mr-4 file:border-0 file:bg-fg file:px-4 file:py-2 file:text-bg")}
              />
            ) : (
              <input {...shared} type={field.type} autoComplete={field.autoComplete} className={inputClass} />
            )}
            {errorText}
          </div>
        );
      })}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-md flex-col gap-2 text-small text-fg-muted">
          <p>
            By submitting, you agree that Stone Creek may contact you by phone or email about this request, as described
            in our{" "}
            <Link href="/privacy" className="text-em underline underline-offset-4 hover:text-fg">
              Privacy Policy
            </Link>
            .
          </p>
          {!live && <p>Demo site — submissions aren’t sent anywhere.</p>}
        </div>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Sending…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
