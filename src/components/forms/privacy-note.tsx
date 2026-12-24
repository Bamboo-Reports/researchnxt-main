import { privacyNote } from "@/content/legal";

/** What a form's details are for, with the policy, just above its submit button. */
export function PrivacyNote({ purpose }: { purpose: string }) {
  return (
    <p className="text-sm leading-relaxed text-ink-soft">
      {purpose} {privacyNote.lead}{" "}
      {/* A new tab, so reading the policy does not lose the entries. */}
      <a
        href={privacyNote.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent underline underline-offset-2"
      >
        {privacyNote.link}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      .
    </p>
  );
}
