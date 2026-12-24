import { analytics } from "@/config/analytics";
import { CONSENT_MAX_AGE_S } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const { measurementId, host } = analytics;

/** gtag.js reads `arguments` objects off the queue, not arrays. */
function gtag(...args: unknown[]): void;
function gtag() {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Google's own off switch: while set, gtag.js sends nothing for this property. */
function setDisabled(disabled: boolean) {
  Object.assign(window, { [`ga-disable-${measurementId}`]: disabled });
}

let started = false;

/**
 * Loads Google Analytics. Call only once the visitor has accepted: nothing is
 * requested from Google before that. Page changes inside the site are counted
 * by the property's own "history events" setting, so nothing here sends them.
 *
 * Consent covers counting visits and nothing else, so every advertising use is
 * refused, whatever the property's own settings allow.
 */
export function startAnalytics() {
  if (window.location.hostname !== host) return;
  setDisabled(false);
  if (started) return;
  started = true;

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: CONSENT_MAX_AGE_S,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

/** Stops sending and removes the cookies, for a visitor who changes their mind. */
export function stopAnalytics() {
  setDisabled(true);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `; domain=.${host}`]) {
      document.cookie = `${name}=; max-age=0; path=/${domain}`;
    }
  }
}
