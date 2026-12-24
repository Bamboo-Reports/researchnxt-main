/**
 * The visitor's answer to the cookie banner, kept in their own browser.
 *
 * Browser-only module state read through `useSyncExternalStore`, so the banner
 * and the footer button share it without a provider around the whole tree.
 */

export type ConsentChoice = "granted" | "denied";
/** `unknown` is the server's answer: nothing renders until the browser reads it. */
export type ConsentState = ConsentChoice | "unanswered" | "unknown";

const KEY = "rnxt-analytics-consent";
/** Ask again after a year, which is also how long the cookies last. */
export const CONSENT_MAX_AGE_S = 365 * 24 * 60 * 60;

const listeners = new Set<() => void>();
/** Stands in for storage where the browser blocks it. */
let remembered: ConsentChoice | null = null;
let settingsOpen = false;

const notify = () => listeners.forEach((listener) => listener());

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  // Another tab answered.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Stored as `<choice>:<timestamp>`. Anything else counts as unanswered. */
export function readConsent(): ConsentState {
  try {
    const [choice, savedAt] = (localStorage.getItem(KEY) ?? "").split(":");
    const fresh = Date.now() - Number(savedAt) < CONSENT_MAX_AGE_S * 1000;
    if (fresh && (choice === "granted" || choice === "denied")) return choice;
  } catch {
    // Storage is blocked: the answer lasts until the page is reloaded.
  }
  return remembered ?? "unanswered";
}

export function saveConsent(choice: ConsentChoice) {
  remembered = choice;
  settingsOpen = false;
  try {
    localStorage.setItem(KEY, `${choice}:${Date.now()}`);
  } catch {
    // As above.
  }
  notify();
}

export const isConsentSettingsOpen = () => settingsOpen;

export function openConsentSettings() {
  settingsOpen = true;
  notify();
}
