"use client";

import { Button, TrailingArrow } from "@/components/ui/button";
import { site } from "@/config/site";
import { companySizes, defaultCountry, downloadFormCopy } from "@/content/download-forms/copy";
import { countries } from "@/content/download-forms/countries";
import type { DownloadFieldName, DownloadFormConfig } from "@/content/download-forms/types";
import { cn } from "@/lib/cn";
import { isFreeEmail } from "@/lib/free-email";
import { Checkbox, Field, Honeypot, Input, Select } from "./fields";
import { isEmail, phoneDigits, useJotformForm, type FormErrors } from "./use-jotform-form";

type Name = DownloadFieldName | "consent";

const TEXT_FIELDS = {
  firstName: { autoComplete: "given-name" },
  lastName: { autoComplete: "family-name" },
  jobTitle: { autoComplete: "organization-title" },
  company: { autoComplete: "organization" },
  email: { type: "email", autoComplete: "email" },
  phone: { type: "tel", autoComplete: "tel" },
  city: { autoComplete: "address-level2" },
} as const;

/** The same on every Jotform that asks for them. */
const OPTIONAL: readonly Name[] = ["phone", "companySize", "country"];

const { labels, errors: messages } = downloadFormCopy;

function validate(form: DownloadFormConfig, values: Record<Name, string>) {
  const errors: FormErrors<Name> = {};
  for (const name of Object.keys(form.fields) as DownloadFieldName[]) {
    if (name === "phone" || name === "companySize" || name === "country") continue;
    if (!values[name]) errors[name] = messages[name];
  }
  if (values.email && !isEmail(values.email)) errors.email = messages.emailInvalid;
  else if (form.workEmailOnly && isFreeEmail(values.email)) errors.email = messages.emailFree;
  if (values.phone && phoneDigits(values.phone).length < 7) errors.phone = messages.phoneInvalid;
  if (form.consent.required && !values.consent) errors.consent = messages.consent;
  return errors;
}

function toJotform(form: DownloadFormConfig, values: Record<Name, string>) {
  const entry: Record<string, string> = {};
  for (const name of Object.keys(form.fields) as DownloadFieldName[]) {
    const field = form.fields[name];
    if (field) entry[field] = name === "phone" ? phoneDigits(values[name]) : values[name];
  }
  if (values.consent) entry[form.consent.field] = form.consent.value;
  return entry;
}

/**
 * The report download form, in the site's own design. Entries land in the
 * report's own Jotform, which keeps sending its emails; the report is then
 * opened from here, since Jotform's redirect ends in a hidden frame.
 */
export function DownloadForm({ form }: { form: DownloadFormConfig }) {
  const fieldNames = Object.keys(form.fields) as DownloadFieldName[];
  const { errors, status, sentRef, handleSubmit, field } = useJotformForm<Name>({
    formId: form.id,
    idPrefix: "download",
    names: [...fieldNames, "consent"],
    validate: (values) => validate(form, values),
    toJotform: (values) => toJotform(form, values),
    redirects: true,
    // A file leaves this page in place; a web report replaces it.
    onSent: () => window.location.assign(form.delivery.url),
  });

  const copy = downloadFormCopy[form.delivery.kind];
  const panel = "rounded-lg border border-line bg-surface p-6";

  if (status === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className={cn(panel, "flex flex-col items-start gap-3 outline-none")}
      >
        <h2 className="text-title font-display-soft">{copy.sentTitle}</h2>
        <p className="leading-relaxed text-ink-soft">{copy.sentBody}</p>
        {/* A plain link: Next's router cannot follow a download. */}
        <a
          href={form.delivery.url}
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          {copy.again}
        </a>
      </div>
    );
  }

  const paired = fieldNames.filter((name) => name !== "question");

  const control = (name: DownloadFieldName) => {
    const required = !OPTIONAL.includes(name);
    if (name === "companySize") {
      return (
        <Select {...field(name)} defaultValue="">
          <option value="">{downloadFormCopy.selectPlaceholder}</option>
          {companySizes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      );
    }
    if (name === "country") {
      return (
        <Select {...field(name)} defaultValue={defaultCountry} autoComplete="country-name">
          <option value="">{downloadFormCopy.selectPlaceholder}</option>
          {countries.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      );
    }
    if (name === "question") {
      return (
        <Select {...field(name)} defaultValue={form.question?.defaultValue ?? ""} aria-required>
          <option value="" disabled>
            {downloadFormCopy.selectPlaceholder}
          </option>
          {form.question?.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      );
    }
    return <Input {...field(name)} {...TEXT_FIELDS[name]} aria-required={required} />;
  };

  const label = (name: DownloadFieldName) => {
    if (name === "question") return form.question?.label ?? "";
    if (name === "email" && form.workEmailOnly) return labels.workEmail;
    return labels[name];
  };

  const row = (name: DownloadFieldName, className?: string) => (
    <Field
      key={name}
      label={label(name)}
      htmlFor={`download-${name}`}
      required={!OPTIONAL.includes(name)}
      error={errors[name]}
      className={className}
    >
      {control(name)}
    </Field>
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label={downloadFormCopy.name}
      className={cn(panel, "relative flex flex-col gap-4")}
    >
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {/* With an odd count the company takes a full row, so no gap is left. */}
        {paired.map((name) =>
          row(
            name,
            name === "company" && paired.length % 2 === 1 ? "sm:col-span-2" : undefined,
          ),
        )}
      </div>

      {form.question ? row("question") : null}

      <div>
        <Checkbox
          {...field("consent")}
          value="yes"
          aria-required={form.consent.required}
          label={
            <>
              {form.consent.segments.map((segment) =>
                segment.href ? (
                  // A new tab, so reading the policy does not lose the entries.
                  <a
                    key={segment.text}
                    href={segment.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline underline-offset-2"
                  >
                    {segment.text}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  segment.text
                ),
              )}
              {form.consent.required ? (
                <span className="ml-1 text-accent" aria-hidden="true">
                  *
                </span>
              ) : null}
            </>
          }
        />
        {errors.consent ? (
          <p id="download-consent-error" className="mt-1.5 text-sm text-danger">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <Honeypot id="download-ref" />

      {status === "failed" ? (
        <p role="alert" className="text-sm leading-relaxed text-danger">
          {downloadFormCopy.failed}{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
            {site.email}
          </a>
        </p>
      ) : null}

      <Button type="submit" size="lg" className="group w-full" disabled={status === "sending"}>
        {status === "sending" ? downloadFormCopy.sending : copy.submit}
        {status === "sending" ? null : <TrailingArrow />}
      </Button>
    </form>
  );
}
