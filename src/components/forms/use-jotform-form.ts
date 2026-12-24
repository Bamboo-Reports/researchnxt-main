"use client";

import { useEffect, useRef, useState } from "react";
import { submitToJotform } from "@/lib/jotform-submit";

/** Nobody fills one of these forms this fast; scripts do. */
const MIN_FILL_MS = 3000;

/** Name of the honeypot input rendered by `Honeypot`. */
const HONEYPOT = "contact_ref";

/** The attachments input is always called this. */
type WithFiles<Name extends string> = Name | "files";
export type FormErrors<Name extends string> = Partial<Record<WithFiles<Name>, string>>;

/**
 * State and submit handling shared by the forms built into this site whose
 * entries land in Jotform. The Jotform must stay free of a captcha: those only
 * work inside Jotform's own page, so one would block the entry.
 */
export function useJotformForm<Name extends string>({
  formId,
  idPrefix,
  names,
  hinted = [],
  filesField,
  validate,
  toJotform,
  redirects = false,
  onSent,
}: {
  formId: string;
  idPrefix: string;
  /** In page order, which decides the first invalid field to focus. */
  names: readonly Name[];
  /** Fields that show a hint when they have no error. */
  hinted?: readonly WithFiles<Name>[];
  /** Only for a form with attachments. */
  filesField?: string;
  /** A field that is not on the page arrives as an empty string. */
  validate: (values: Record<Name, string>, files: File[]) => FormErrors<Name>;
  toJotform: (values: Record<Name, string>) => Record<string, string>;
  /** The Jotform sends visitors to a link after submitting. */
  redirects?: boolean;
  onSent?: () => void;
}) {
  const [errors, setErrors] = useState<FormErrors<Name>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const mountedAt = useRef(0);
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  // The form is gone once sent, so focus moves to the message replacing it.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(
      names.map((name) => [name, String(data.get(name) ?? "").trim()]),
    ) as Record<Name, string>;
    // An empty file input still yields one nameless, zero-byte entry.
    const files = data
      .getAll("files")
      .filter((entry): entry is File => entry instanceof File && entry.name !== "");

    const found = validate(values, files);
    setErrors(found);
    const firstInvalid = [...names, "files"].find((name) => name in found);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Caught by the honeypot or the timer. Say so rather than faking success:
    // a person caught by mistake can try again or write in.
    if (data.get(HONEYPOT) || performance.now() - mountedAt.current < MIN_FILL_MS) {
      setStatus("failed");
      return;
    }

    setStatus("sending");
    try {
      await submitToJotform(formId, toJotform(values), {
        files: filesField ? { [filesField]: files } : undefined,
        redirects,
      });
    } catch {
      setStatus("failed");
      return;
    }
    setStatus("sent");
    onSent?.();
  }

  /** Props wiring a control to its name, error and hint. */
  const field = (name: WithFiles<Name>) => {
    const id = `${idPrefix}-${name}`;
    return {
      id,
      name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name]
        ? `${id}-error`
        : hinted.includes(name)
          ? `${id}-hint`
          : undefined,
      onChange: () => {
        if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
      },
    };
  };

  return { errors, status, sentRef, handleSubmit, field };
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Jotform's phone fields are numeric. */
export function phoneDigits(value: string) {
  return value.replace(/\D/g, "");
}

/** The first problem with the chosen files, if any. */
export function checkFiles(files: File[], types: readonly string[], maxBytes: number) {
  if (files.some((file) => !types.includes(file.name.split(".").pop()?.toLowerCase() ?? ""))) {
    return "type";
  }
  return files.some((file) => file.size > maxBytes) ? "size" : null;
}
