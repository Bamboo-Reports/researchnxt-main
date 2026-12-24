"use client";

import { Button, TrailingArrow } from "@/components/ui/button";
import { site } from "@/config/site";
import { contactForm } from "@/content/contact";
import { Field, FileInput, Honeypot, Input, Select, Textarea } from "./fields";
import { PrivacyNote } from "./privacy-note";
import {
  checkFiles,
  isEmail,
  phoneDigits,
  useJotformForm,
  type FormErrors,
} from "./use-jotform-form";

/** "[RNXT] Business Enquiry Form". It must stay free of a captcha: Jotform's
    only work inside its own page, so one would block this form. */
const FORM_ID = "92022271643449";

/** Jotform's field names, read from the hosted form. */
const JOTFORM_FIELD = {
  firstName: "q3_firstName",
  lastName: "q4_lastName",
  email: "q22_businessEmail",
  phone: "q12_bestNumber",
  interest: "q11_yourArea",
  requirement: "q21_yourRequirement",
} as const;
const JOTFORM_FILES = "q7_uploadRfp[]";

/** Jotform's own limits on the upload field. */
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const FILE_TYPES = ["pdf", "doc", "docx", "xls", "csv", "txt", "rtf", "zip", "jpg", "jpeg", "png"];

type FieldName = keyof typeof JOTFORM_FIELD;

const FIELD_NAMES = Object.keys(JOTFORM_FIELD) as FieldName[];

function validate(values: Record<FieldName, string>, files: File[]) {
  const errors: FormErrors<FieldName> = {};
  for (const name of FIELD_NAMES) {
    if (!values[name]) errors[name] = contactForm.errors[name];
  }
  if (values.email && !isEmail(values.email)) errors.email = contactForm.errors.emailInvalid;
  if (values.phone && phoneDigits(values.phone).length < 7) {
    errors.phone = contactForm.errors.phoneInvalid;
  }
  const fileProblem = checkFiles(files, FILE_TYPES, MAX_FILE_BYTES);
  if (fileProblem === "type") errors.files = contactForm.errors.fileType;
  if (fileProblem === "size") errors.files = contactForm.errors.fileSize;
  return errors;
}

function toJotform(values: Record<FieldName, string>) {
  return Object.fromEntries(
    FIELD_NAMES.map((name) => [
      JOTFORM_FIELD[name],
      name === "phone" ? phoneDigits(values.phone) : values[name],
    ]),
  );
}

/**
 * The enquiry form, in the site's own design. Entries still land in Jotform,
 * so notifications and integrations are managed there.
 */
export function ContactForm() {
  const { errors, status, sentRef, handleSubmit, field } = useJotformForm({
    formId: FORM_ID,
    idPrefix: "contact",
    names: FIELD_NAMES,
    hinted: ["email", "files"],
    filesField: JOTFORM_FILES,
    validate,
    toJotform,
  });

  if (status === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="flex flex-col gap-3 outline-none">
        <h2 className="text-title font-display-soft">{contactForm.sent.title}</h2>
        <p className="leading-relaxed text-ink-soft">{contactForm.sent.body}</p>
      </div>
    );
  }

  const { labels, hints } = contactForm;

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field label={labels.firstName} htmlFor="contact-firstName" required error={errors.firstName}>
          <Input {...field("firstName")} autoComplete="given-name" aria-required />
        </Field>
        <Field label={labels.lastName} htmlFor="contact-lastName" required error={errors.lastName}>
          <Input {...field("lastName")} autoComplete="family-name" aria-required />
        </Field>
        <Field label={labels.email} htmlFor="contact-email" required hint={hints.email} error={errors.email}>
          <Input {...field("email")} type="email" autoComplete="email" aria-required />
        </Field>
        <Field label={labels.phone} htmlFor="contact-phone" required error={errors.phone}>
          <Input {...field("phone")} type="tel" autoComplete="tel" aria-required />
        </Field>
      </div>

      <Field label={labels.interest} htmlFor="contact-interest" required error={errors.interest}>
        <Select {...field("interest")} defaultValue="" aria-required>
          <option value="" disabled>
            {contactForm.selectPlaceholder}
          </option>
          {contactForm.interests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </Select>
      </Field>

      <Field label={labels.requirement} htmlFor="contact-requirement" required error={errors.requirement}>
        <Textarea {...field("requirement")} rows={5} aria-required />
      </Field>

      <Field label={labels.files} htmlFor="contact-files" hint={hints.files} error={errors.files}>
        <FileInput {...field("files")} types={FILE_TYPES} multiple />
      </Field>

      <Honeypot id="contact-ref" />

      {status === "failed" ? (
        <p role="alert" className="text-sm leading-relaxed text-danger">
          {contactForm.failed}{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
            {site.email}
          </a>
        </p>
      ) : null}

      <PrivacyNote purpose={contactForm.privacy} />

      <div>
        <Button type="submit" size="lg" className="group" disabled={status === "sending"}>
          {status === "sending" ? contactForm.sending : contactForm.submit}
          {status === "sending" ? null : <TrailingArrow />}
        </Button>
      </div>
    </form>
  );
}
