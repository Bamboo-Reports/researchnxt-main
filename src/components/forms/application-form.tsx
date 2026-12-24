"use client";

import { useState } from "react";
import { Button, TrailingArrow } from "@/components/ui/button";
import { site } from "@/config/site";
import { applicationForm, openings } from "@/content/careers";
import { Field, FileInput, Honeypot, Input, RadioGroup, Select } from "./fields";
import { PrivacyNote } from "./privacy-note";
import {
  checkFiles,
  isEmail,
  phoneDigits,
  useJotformForm,
  type FormErrors,
} from "./use-jotform-form";

/** "[RNXT] Job Application Leads". It must stay free of a captcha: Jotform's
    only work inside its own page, so one would block this form. */
const FORM_ID = "242812511285048";

/** Jotform's field names, read from the hosted form, in page order. */
const JOTFORM_FIELD = {
  firstName: "q4_yourFirst",
  lastName: "q6_yourLast",
  email: "q5_yourEmail",
  phone: "q7_mobilePhone",
  qualification: "q11_qualification",
  role: "q17_postApplying17",
  city: "q10_yourCurrent",
  source: "q12_howDid12",
  working: "q20_areYou20",
  experience: "q21_totalJob",
  notice: "q23_totalJob23",
  joining: "q14_areYou",
} as const;
const JOTFORM_FILES = "q15_uploadYour[]";

/** Jotform's own limits on the resume field. */
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const FILE_TYPES = ["pdf", "doc", "docx"];

type FieldName = keyof typeof JOTFORM_FIELD;

const FIELD_NAMES = Object.keys(JOTFORM_FIELD) as FieldName[];

/** Follow-up questions, by the answer to "Are you currently working?". */
const FOLLOW_UPS: Partial<Record<FieldName, string>> = {
  experience: "Yes",
  notice: "Yes",
  joining: "No",
};

function validate(values: Record<FieldName, string>, files: File[]) {
  const errors: FormErrors<FieldName> = {};
  for (const name of FIELD_NAMES) {
    const askedWhen = FOLLOW_UPS[name];
    if (askedWhen && askedWhen !== values.working) continue;
    if (!values[name]) errors[name] = applicationForm.errors[name];
  }
  if (values.email && !isEmail(values.email)) errors.email = applicationForm.errors.emailInvalid;
  if (values.phone && phoneDigits(values.phone).length < 7) {
    errors.phone = applicationForm.errors.phoneInvalid;
  }
  if (files.length === 0) errors.files = applicationForm.errors.files;
  const fileProblem = checkFiles(files, FILE_TYPES, MAX_FILE_BYTES);
  if (fileProblem === "type") errors.files = applicationForm.errors.fileType;
  if (fileProblem === "size") errors.files = applicationForm.errors.fileSize;
  return errors;
}

function toJotform(values: Record<FieldName, string>) {
  return Object.fromEntries(
    FIELD_NAMES
      // As on Jotform's page: an unasked dropdown is sent empty, an unasked
      // radio is not sent at all.
      .filter((name) => name !== "joining" || values.joining)
      .map((name) => [
        JOTFORM_FIELD[name],
        name === "phone" ? phoneDigits(values.phone) : values[name],
      ]),
  );
}

/**
 * The job application form, in the site's own design. Entries still land in
 * Jotform, so notifications are managed there.
 */
export function ApplicationForm() {
  const { errors, status, sentRef, handleSubmit, field } = useJotformForm({
    formId: FORM_ID,
    idPrefix: "application",
    names: FIELD_NAMES,
    hinted: ["files"],
    filesField: JOTFORM_FILES,
    validate,
    toJotform,
  });
  const [working, setWorking] = useState("");

  if (status === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="flex flex-col gap-3 outline-none">
        <h3 className="text-title font-display-soft">{applicationForm.sent.title}</h3>
        <p className="leading-relaxed text-ink-soft">{applicationForm.sent.body}</p>
      </div>
    );
  }

  const { labels, options } = applicationForm;

  const fieldProps = (name: Exclude<FieldName, "working" | "joining">) => ({
    label: labels[name],
    htmlFor: `application-${name}`,
    required: true,
    error: errors[name],
  });
  const select = (
    name: "qualification" | "role" | "source" | "experience" | "notice",
    choices: readonly string[],
  ) => (
    <Field {...fieldProps(name)}>
      <Select
        {...field(name)}
        // One opening leaves nothing to choose.
        defaultValue={name === "role" && choices.length === 1 ? choices[0] : ""}
        aria-required
      >
        <option value="" disabled>
          {applicationForm.selectPlaceholder}
        </option>
        {choices.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Select>
    </Field>
  );
  const radios = (name: "working" | "joining", onAnswer?: (value: string) => void) => {
    const { onChange, ...props } = field(name);
    return (
      <RadioGroup
        {...props}
        label={labels[name]}
        options={options[name]}
        required
        error={errors[name]}
        onChange={(value) => {
          onChange();
          onAnswer?.(value);
        }}
      />
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field {...fieldProps("firstName")}>
          <Input {...field("firstName")} autoComplete="given-name" aria-required />
        </Field>
        <Field {...fieldProps("lastName")}>
          <Input {...field("lastName")} autoComplete="family-name" aria-required />
        </Field>
        <Field {...fieldProps("email")}>
          <Input {...field("email")} type="email" autoComplete="email" aria-required />
        </Field>
        <Field {...fieldProps("phone")}>
          <Input {...field("phone")} type="tel" autoComplete="tel" aria-required />
        </Field>
        {select("qualification", options.qualification)}
        {select("role", openings.map((opening) => opening.title))}
        <Field {...fieldProps("city")}>
          <Input {...field("city")} autoComplete="address-level2" aria-required />
        </Field>
        {select("source", options.source)}
      </div>

      {radios("working", setWorking)}

      {working === "Yes" ? (
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {select("experience", options.experience)}
          {select("notice", options.notice)}
        </div>
      ) : null}
      {working === "No" ? radios("joining") : null}

      <Field
        label={labels.files}
        htmlFor="application-files"
        required
        hint={applicationForm.hints.files}
        error={errors.files}
      >
        <FileInput {...field("files")} types={FILE_TYPES} multiple aria-required />
      </Field>

      <Honeypot id="application-ref" />

      {status === "failed" ? (
        <p role="alert" className="text-sm leading-relaxed text-danger">
          {applicationForm.failed}{" "}
          <a
            href={`mailto:${site.careersEmail}`}
            className="font-semibold underline underline-offset-2"
          >
            {site.careersEmail}
          </a>
        </p>
      ) : null}

      <PrivacyNote purpose={applicationForm.privacy} />

      <div>
        <Button type="submit" size="lg" className="group" disabled={status === "sending"}>
          {status === "sending" ? applicationForm.sending : applicationForm.submit}
          {status === "sending" ? null : <TrailingArrow />}
        </Button>
      </div>
    </form>
  );
}
