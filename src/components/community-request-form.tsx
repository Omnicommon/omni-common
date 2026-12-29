"use client";

import Link from "next/link";
import { useState } from "react";

/* The request form is drawn here and posted straight to HubSpot's form
   submission endpoint (same approach as the footer contact form), so
   HubSpot's embed is not loaded. The HubSpot form only needs to exist;
   its fields are filled by contact property name.

   Never add a Slack invite link to this file. Invites are emailed one by
   one after a person approves the request in HubSpot. */

const HUBSPOT_PORTAL_ID = "247714074";
/* The "Community request" HubSpot form. Not the sitewide contact form. If this
   is ever emptied the form becomes a preview: it validates, but sends nothing. */
const HUBSPOT_FORM_ID: string = "8ccffd7a-12b9-46b0-a88d-f08c4517f439";
const HUBSPOT_SUBMIT_URL = `https://api-na2.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`;

/* Contact property internal names. The three custom ones must be created in
   HubSpot with exactly these names before the form goes live. */
const PROPERTY = {
  firstName: "firstname",
  lastName: "lastname",
  email: "email",
  company: "company",
  role: "jobtitle",
  cellPhone: "mobilephone",
  aiChallenge: "community_ai_challenge",
  smsConsent: "community_sms_consent",
  inviteStatus: "community_invite_status",
} as const;

const FORM_NAME = "community-request";

const COPY = {
  preview_notice:
    "Preview only. This form isn't connected to HubSpot yet, so nothing is sent.",
  labels: {
    firstName: "First name",
    lastName: "Last name",
    email: "Work email",
    company: "Company",
    role: "Role",
    cellPhone: "Cell phone (optional)",
    aiChallenge: "What are you trying to solve with AI right now?",
  },
  placeholders: {
    firstName: "First name",
    lastName: "Last name",
    email: "you@company.com",
    company: "Company name",
    role: "Owner, CMO, VP Marketing...",
    cellPhone: "(555) 555-5555",
    aiChallenge: "A sentence or two is plenty.",
  },
  consent_before:
    "Yes, Omni Common can text me at the number above about the AI & Business Growth community and related Omni Common updates. Optional, and not a condition of joining. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. See our ",
  consent_link: "Privacy Policy",
  consent_after: ".",
  submit: "Request an Invite",
  submitting: "Sending…",
  success_heading: "Thanks. Your request is in.",
  success_body:
    "We review every request personally and will email you an invite if it's a fit.",
  error_required: "Please fill in every field marked with a star.",
  error_email: "That email doesn't look right. Please check it.",
  error_phone: "Add a cell phone number, or untick the texting box.",
  error_send_before: "Something went wrong and your request wasn't sent. Please try again, or write to ",
  error_preview: "Preview only: the form checks out, but nothing was sent.",
  contact_email: "contact@omnicommon.com",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";
type ErrorKind = "required" | "email" | "phone" | "send" | "preview";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export function CommunityRequestForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [cellPhone, setCellPhone] = useState("");
  const [aiChallenge, setAiChallenge] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [botField, setBotField] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null);

  const fail = (kind: ErrorKind) => {
    setErrorKind(kind);
    setStatus("error");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const required = [firstName, lastName, email, company, role, aiChallenge];
    if (required.some((value) => !value.trim())) return fail("required");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return fail("email");
    if (smsConsent && !cellPhone.trim()) return fail("phone");

    // Honeypot: a filled hidden field means a bot. Report success, send nothing.
    if (botField) {
      setStatus("success");
      return;
    }
    if (!HUBSPOT_FORM_ID) return fail("preview");

    setErrorKind(null);
    setStatus("submitting");
    try {
      const fields: { objectTypeId: string; name: string; value: string }[] = [
        { objectTypeId: "0-1", name: PROPERTY.email, value: email.trim() },
        { objectTypeId: "0-1", name: PROPERTY.firstName, value: firstName.trim() },
        { objectTypeId: "0-1", name: PROPERTY.lastName, value: lastName.trim() },
        { objectTypeId: "0-1", name: PROPERTY.company, value: company.trim() },
        { objectTypeId: "0-1", name: PROPERTY.role, value: role.trim() },
        { objectTypeId: "0-1", name: PROPERTY.aiChallenge, value: aiChallenge.trim() },
        // Every request starts as pending. A person changes it in HubSpot.
        { objectTypeId: "0-1", name: PROPERTY.inviteStatus, value: "pending" },
      ];
      if (cellPhone.trim()) {
        fields.push({ objectTypeId: "0-1", name: PROPERTY.cellPhone, value: cellPhone.trim() });
      }
      // Texting consent is only ever sent as an explicit yes, with a number.
      if (smsConsent && cellPhone.trim()) {
        fields.push({ objectTypeId: "0-1", name: PROPERTY.smsConsent, value: "true" });
      }
      const hutk = readCookie("hubspotutk");
      const response = await fetch(HUBSPOT_SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          context: {
            pageUri: window.location.href,
            pageName: document.title,
            ...(hutk ? { hutk } : {}),
          },
        }),
      });
      if (!response.ok) throw new Error(`Submission failed: ${response.status}`);
      setStatus("success");
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { form_name: FORM_NAME });
      }
    } catch (err) {
      console.error("Community request form error", err);
      fail("send");
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex flex-col gap-3 py-6">
        <span
          className="flex size-11 items-center justify-center rounded-full bg-lime text-(--navy)"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 12L10 18L20 6"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="font-heading text-2xl leading-[1.2] font-bold tracking-[-0.01em] text-foreground">
          {COPY.success_heading}
        </h3>
        <p className="max-w-[460px] font-body text-base leading-6 text-(--foreground-muted)">
          {COPY.success_body}
        </p>
      </div>
    );
  }

  return (
    <form name={FORM_NAME} onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      {!HUBSPOT_FORM_ID && (
        <p className="rounded-xl border border-dashed border-(--teal)/40 bg-(--surface) px-4 py-3 font-ui text-[13px] leading-5 font-semibold text-(--teal)">
          {COPY.preview_notice}
        </p>
      )}

      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out if you&apos;re human:{" "}
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </label>
      </p>

      <div className="grid gap-7 sm:grid-cols-2 sm:gap-5">
        <Field
          id="community-first-name"
          label={COPY.labels.firstName}
          placeholder={COPY.placeholders.firstName}
          value={firstName}
          onChange={setFirstName}
          autoComplete="given-name"
          required
        />
        <Field
          id="community-last-name"
          label={COPY.labels.lastName}
          placeholder={COPY.placeholders.lastName}
          value={lastName}
          onChange={setLastName}
          autoComplete="family-name"
          required
        />
      </div>

      <Field
        id="community-email"
        label={COPY.labels.email}
        placeholder={COPY.placeholders.email}
        value={email}
        onChange={setEmail}
        type="email"
        autoComplete="email"
        required
      />

      <div className="grid gap-7 sm:grid-cols-2 sm:gap-5">
        <Field
          id="community-company"
          label={COPY.labels.company}
          placeholder={COPY.placeholders.company}
          value={company}
          onChange={setCompany}
          autoComplete="organization"
          required
        />
        <Field
          id="community-role"
          label={COPY.labels.role}
          placeholder={COPY.placeholders.role}
          value={role}
          onChange={setRole}
          autoComplete="organization-title"
          required
        />
      </div>

      <Field
        id="community-cell-phone"
        label={COPY.labels.cellPhone}
        placeholder={COPY.placeholders.cellPhone}
        value={cellPhone}
        onChange={setCellPhone}
        type="tel"
        autoComplete="tel"
      />

      <Field
        id="community-ai-challenge"
        label={COPY.labels.aiChallenge}
        placeholder={COPY.placeholders.aiChallenge}
        value={aiChallenge}
        onChange={setAiChallenge}
        textarea
        required
      />

      <div className="flex items-start gap-3">
        <input
          id="community-sms-consent"
          name="sms-consent"
          type="checkbox"
          checked={smsConsent}
          onChange={(e) => setSmsConsent(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-(--teal)"
        />
        <label
          htmlFor="community-sms-consent"
          className="font-body text-[13px] leading-5 text-(--foreground-muted)"
        >
          {COPY.consent_before}
          <Link href="/privacy" className="font-semibold text-(--teal) underline">
            {COPY.consent_link}
          </Link>
          {COPY.consent_after}
        </label>
      </div>

      <div className="self-start">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full bg-(--teal) px-7 py-3 font-ui text-base font-semibold text-white shadow-[3px_4px_0_0_var(--lime)] transition-[box-shadow,transform] duration-200 hover:shadow-[6px_6px_0_0_var(--lime)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_var(--lime)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? COPY.submitting : COPY.submit}
        </button>
      </div>

      <div role="alert" aria-live="assertive" className="min-h-5">
        {status === "error" && errorKind && (
          <p
            className={`font-body text-sm leading-5 ${
              errorKind === "preview" ? "text-(--teal)" : "text-[#b00020]"
            }`}
          >
            {errorKind === "required" && COPY.error_required}
            {errorKind === "email" && COPY.error_email}
            {errorKind === "phone" && COPY.error_phone}
            {errorKind === "preview" && COPY.error_preview}
            {errorKind === "send" && (
              <>
                {COPY.error_send_before}
                <a href={`mailto:${COPY.contact_email}`} className="underline">
                  {COPY.contact_email}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  textarea?: boolean;
  required?: boolean;
};

const FIELD_CLASS =
  "w-full border-b border-(--border) bg-[#F5F5F5] px-4 font-body text-lg text-foreground placeholder:text-[rgba(38,38,38,0.5)] focus:outline-none focus:ring-2 focus:ring-(--teal)/40";

function Field({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
  textarea = false,
  required = false,
}: FieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-[10.5px]">
      <label
        htmlFor={id}
        className="font-ui text-xs leading-4 font-semibold tracking-[0.2em] text-(--teal) uppercase"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          rows={4}
          className={`${FIELD_CLASS} resize-none pt-3 pb-3`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={`${FIELD_CLASS} pt-3.5 pb-4`}
        />
      )}
    </div>
  );
}
