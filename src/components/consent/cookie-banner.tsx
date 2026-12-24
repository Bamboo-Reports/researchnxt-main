"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cookieConsent } from "@/content/consent";
import {
  isConsentSettingsOpen,
  readConsent,
  saveConsent,
  subscribeConsent,
  type ConsentState,
} from "@/lib/consent";
import { startAnalytics, stopAnalytics } from "@/lib/google-analytics";

/**
 * Asks before Google Analytics loads, and loads it once accepted.
 *
 * It does not block the page: ignoring it is the same as rejecting. Accept and
 * Reject look alike on purpose, since consent has to be as easy to refuse as
 * to give. The footer's "Cookie settings" brings it back.
 */
export function CookieBanner() {
  const consent = useSyncExternalStore<ConsentState>(
    subscribeConsent,
    readConsent,
    () => "unknown",
  );
  const reopened = useSyncExternalStore(
    subscribeConsent,
    isConsentSettingsOpen,
    () => false,
  );
  const banner = useRef<HTMLElement>(null);

  useEffect(() => {
    if (consent === "granted") startAnalytics();
    if (consent === "denied") stopAnalytics();
  }, [consent]);

  // Only when asked for: a first visit must not lose its place to a banner.
  useEffect(() => {
    if (reopened) banner.current?.focus();
  }, [reopened]);

  if (consent !== "unanswered" && !reopened) return null;

  return (
    <section
      ref={banner}
      tabIndex={-1}
      aria-label={cookieConsent.label}
      className="anim-rise fixed inset-x-0 bottom-0 z-[var(--z-banner)] border-t border-line-strong bg-surface-bright pb-[env(safe-area-inset-bottom)] outline-none print:hidden"
    >
      <Container className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="flex flex-col gap-1">
          <p className="font-semibold text-ink">{cookieConsent.title}</p>
          <p className="max-w-[72ch] text-sm leading-relaxed text-ink-soft">
            {cookieConsent.body}{" "}
            <Link
              href={cookieConsent.policyHref}
              className="text-accent underline underline-offset-2"
            >
              {cookieConsent.policyLink}
            </Link>
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={() => saveConsent("denied")}
          >
            {cookieConsent.reject}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => saveConsent("granted")}
          >
            {cookieConsent.accept}
          </Button>
        </div>
      </Container>
    </section>
  );
}
