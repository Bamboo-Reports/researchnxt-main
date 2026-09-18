"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { preconnect } from "react-dom";

import { site } from "@/config/site";

/**
 * Jotform iframe embed with Jotform's resize handler, which keeps the iframe's
 * height in step with the form (validation errors, multi-page, thank-you
 * screen). The handler script loads once and is shared by every embed on the
 * page. The original snippet's `window.parent.scrollTo(0,0)` on load is
 * deliberately dropped: the form sits mid-page here, and yanking the visitor
 * to the top would be a bug, not a feature.
 *
 * Most forms redirect to an external link on submit. That leaves the iframe
 * parked on Jotform's post-submit page, so a visitor who comes back (from the
 * new tab, or with the back button) found an empty box until they reloaded.
 * The embed now notices a submission and puts a fresh form back when the
 * visitor returns.
 */

declare global {
  interface Window {
    jotformEmbedHandler?: (selector: string, base: string) => void;
  }
}

const HANDLER_SRC = "https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js";

/**
 * The src Jotform's handler would give the frame, copied from
 * `for-form-embed-handler.js`: the page's query, then the frame's own query,
 * each value re-encoded, then `isIframeEmbed` and `parentURL`. Marking the
 * frame with it tells the handler the frame is already embedded, so it does
 * not swap in a copy and load the form a second time. If Jotform changes the
 * recipe the mark stops matching and the handler simply swaps as before.
 */
function handlerEmbedSrc(src: string, href: string) {
  const reencode = (query: string) =>
    query
      .split("&")
      .map((pair) => {
        const value = pair.substring(pair.indexOf("=") + 1);
        return pair.replace(
          value,
          encodeURIComponent(decodeURIComponent(value)),
        );
      })
      .join("&")
      .split("&")
      .filter(Boolean);

  const params: string[] = [];
  if (href.includes("?")) {
    params.push(...reencode(href.substring(href.indexOf("?") + 1)));
  }
  let base = src;
  if (src.includes("?")) {
    params.push(...reencode(src.substring(src.indexOf("?") + 1)));
    base = src.substring(0, src.indexOf("?"));
  }
  params.push("isIframeEmbed=1", `parentURL=${encodeURIComponent(href)}`);
  return `${base}?${params.join("&")}`;
}

function isJotformOrigin(origin: string) {
  try {
    const host = new URL(origin).hostname;
    return /(^|\.)(jotform\.com|jotfor\.ms)$/.test(host);
  } catch {
    return false;
  }
}

export function JotformEmbed({
  formId,
  title,
}: {
  formId: string;
  /** Accessible name for the iframe. */
  title: string;
}) {
  // Jotform takes one to two seconds to answer, so open the connections while
  // the page is still parsing.
  preconnect("https://form.jotform.com");
  preconnect("https://cdn.jotfor.ms");

  // Start the frame on the embedded version of the form, which is what the
  // handler would otherwise reload it as.
  const pathname = usePathname();
  const formUrl = `https://form.jotform.com/${formId}?isIframeEmbed=1&parentURL=${encodeURIComponent(
    `${site.url}${pathname}`,
  )}`;

  useEffect(() => {
    // Skip the handler's reload, unless the page has a query string: then
    // the reload is what forwards UTM and prefill parameters to the form.
    const iframe = document.getElementById(`JotFormIFrame-${formId}`);
    if (iframe instanceof HTMLIFrameElement && !window.location.search) {
      try {
        iframe.setAttribute(
          "data-jf-embed-src",
          handlerEmbedSrc(iframe.src, window.location.href),
        );
      } catch {
        // A malformed URL: let the handler reload the frame as it always has.
      }
    }

    const init = () =>
      window.jotformEmbedHandler?.(
        `iframe[id='JotFormIFrame-${formId}']`,
        "https://form.jotform.com/",
      );

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${HANDLER_SRC}"]`,
    );
    if (existing) {
      if (window.jotformEmbedHandler) init();
      else existing.addEventListener("load", init);
      return () => existing.removeEventListener("load", init);
    }

    const script = document.createElement("script");
    script.src = HANDLER_SRC;
    script.async = true;
    script.addEventListener("load", init);
    document.body.appendChild(script);
    return () => script.removeEventListener("load", init);
  }, [formId]);

  useEffect(() => {
    const iframeId = `JotFormIFrame-${formId}`;
    // Jotform's handler swaps our iframe for a clone carrying
    // `isIframeEmbed=1&parentURL=...`, and only that version of the form
    // reports its height. So always look the live element up by id, and
    // reload it with its own src rather than the bare form URL.
    const live = () => {
      const el = document.getElementById(iframeId);
      return el instanceof HTMLIFrameElement ? el : null;
    };

    // A Jotform form is one document: page steps and validation happen in
    // place, so a second load of the same element means it has moved on to
    // the post-submit page.
    let counted: HTMLIFrameElement | null = null;
    let loads = 0;
    let submitted = false;
    // Loads that land just after a reset belong to the reset (the browser's
    // restored page can finish loading alongside the fresh form), so they set
    // the baseline instead of counting as a submission.
    let resetAt = -Infinity;
    const SETTLE_MS = 3000;
    // Most report forms "redirect" to a file download. A download never
    // replaces the page, so the frame just sits on Jotform's blank
    // post-submit page. That page reports no height, where a thank-you page
    // does (just before or just after its load), so a short silence after a
    // submit means blank.
    let blankTimer: ReturnType<typeof setTimeout> | undefined;
    let lastHeightAt = -Infinity;
    const HEIGHT_WINDOW_MS = 500;
    // The blank frame is still fetching the download, and navigating it now
    // would cancel that. So it is hidden, not reloaded, and a fresh frame
    // takes its place at once; the spent one is dropped once the download has
    // long since started.
    const SPENT_MS = 30000;
    const spent = new Set<{ frame: HTMLIFrameElement; timer: number }>();

    // `location.replace` is allowed cross-origin and, unlike setting `src`,
    // does not push an entry onto the visitor's back-button history.
    const reset = () => {
      const iframe = live();
      if (!iframe) return;
      clearTimeout(blankTimer);
      submitted = false;
      loads = 0;
      resetAt = performance.now();
      // The post-submit page shrank the frame; give the form room until it
      // reports its real height.
      iframe.style.height = "539px";
      try {
        iframe.contentWindow?.location.replace(iframe.src);
      } catch {
        iframe.setAttribute("src", iframe.src);
      }
    };

    const swapForFresh = () => {
      const old = live();
      if (!old) return;
      clearTimeout(blankTimer);
      submitted = false;
      loads = 0;
      resetAt = performance.now();
      const fresh = old.cloneNode(false) as HTMLIFrameElement;
      old.removeAttribute("id");
      old.setAttribute("aria-hidden", "true");
      old.tabIndex = -1;
      Object.assign(old.style, {
        position: "absolute",
        left: "-9999px",
        width: "1px",
        height: "1px",
        opacity: "0",
        pointerEvents: "none",
      });
      old.after(fresh);
      const entry = {
        frame: old,
        timer: window.setTimeout(() => {
          old.remove();
          spent.delete(entry);
        }, SPENT_MS),
      };
      spent.add(entry);
    };

    // `load` does not bubble, but a capturing listener still sees it, and it
    // keeps working after the handler replaces the element.
    const onLoad = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLIFrameElement)) return;
      if (target.id !== iframeId || !target.isConnected) return;
      if (target !== counted || performance.now() - resetAt < SETTLE_MS) {
        counted = target;
        loads = 1;
        return;
      }
      loads += 1;
      if (loads > 1) {
        submitted = true;
        clearTimeout(blankTimer);
        if (performance.now() - lastHeightAt > HEIGHT_WINDOW_MS) {
          blankTimer = setTimeout(swapForFresh, HEIGHT_WINDOW_MS);
        }
      }
    };

    const onMessage = (event: MessageEvent) => {
      const iframe = live();
      if (!iframe || event.source !== iframe.contentWindow) return;
      if (!isJotformOrigin(event.origin)) return;
      const data = event.data as unknown;
      const action =
        typeof data === "object" && data !== null && "action" in data
          ? (data as { action: unknown }).action
          : data;
      // The post-submit page is showing something, a thank-you message
      // perhaps, so leave it on screen.
      if (typeof data === "string" && data.startsWith("setHeight")) {
        lastHeightAt = performance.now();
        clearTimeout(blankTimer);
      }
      if (typeof action === "string" && action.includes("submission-completed")) {
        submitted = true;
      }
    };

    // Redirect opened a new tab: reset once the visitor switches back.
    const onVisibility = () => {
      if (document.visibilityState === "visible" && submitted) reset();
    };

    // Redirect replaced this page and the visitor came back with the back
    // button, served from the back/forward cache.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && submitted) reset();
    };

    document.addEventListener("load", onLoad, true);
    window.addEventListener("message", onMessage);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);

    // Same case without the cache: the page reloads, but the browser restores
    // the iframe to the last page it showed, which is the post-submit one.
    const [nav] = performance.getEntriesByType(
      "navigation",
    ) as PerformanceNavigationTiming[];
    if (nav?.type === "back_forward") reset();

    return () => {
      clearTimeout(blankTimer);
      for (const { frame, timer } of spent) {
        clearTimeout(timer);
        frame.remove();
      }
      document.removeEventListener("load", onLoad, true);
      window.removeEventListener("message", onMessage);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [formId]);

  return (
    <div className="relative">
      <FormSkeleton />
      {/* Positioned so it paints over the skeleton. A frame is see-through
          until its page paints, so the skeleton shows only while the form is
          loading, or while the frame sits blank after a submit. */}
      <iframe
        id={`JotFormIFrame-${formId}`}
        title={title}
        allow="geolocation; microphone; camera; fullscreen; payment"
        src={formUrl}
        className="relative w-full border-0"
        style={{ minWidth: "100%", maxWidth: "100%", height: "539px" }}
        scrolling="no"
      />
    </div>
  );
}

/**
 * Generic placeholder that sits behind the frame. The forms differ in fields
 * and length, so this is only a column of label-and-field rows, clipped to the
 * frame's height, rather than the shape of any one form.
 */
const SKELETON_LABEL_WIDTHS = ["w-24", "w-32", "w-20", "w-28", "w-36", "w-24"];

function FormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-surface-subtle"
    >
      <div className="form-skeleton mx-auto max-w-[36rem] space-y-5 px-8 pt-8">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="space-y-2">
            <div
              className={`h-3 rounded bg-line ${SKELETON_LABEL_WIDTHS[i % SKELETON_LABEL_WIDTHS.length]}`}
            />
            <div className="h-9 rounded bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}
