"use client";

import { cookieConsent } from "@/content/consent";
import { openConsentSettings } from "@/lib/consent";

/** Reopens the cookie banner, so a choice can be changed at any time. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      {cookieConsent.settings}
    </button>
  );
}
