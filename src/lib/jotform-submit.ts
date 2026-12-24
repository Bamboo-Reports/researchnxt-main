/**
 * Posts a form built into this site to a Jotform form's own submit address,
 * the way Jotform's hosted page does, so entries, notification emails and
 * integrations keep working and no API key is involved. Adapted from
 * `jotformSubmit.ts` in bamboo-reports-web, with file uploads added.
 *
 * The POST goes through a hidden iframe because Jotform answers with a page
 * and no CORS headers, so `fetch` could not read the result. That page posts a
 * `submission-completed` message to its parent, and only that counts as sent:
 * the frame's `load` event also fires for error pages.
 *
 * A Jotform that redirects to a link never sends that message, so with
 * `redirects` any reply counts as sent. That cannot tell a rejected entry from
 * an accepted one; a separate request at least rules out a blocked or offline
 * connection, whose error page would also fire `load`. The sandbox stops the
 * redirect from downloading anything: the caller opens the link itself.
 */

const SUBMIT_URL = "https://submit.jotform.com/submit/";
const TIMEOUT_MS = 20_000;
/** Attachments get longer: 10 MB on a slow uplink takes a couple of minutes. */
const UPLOAD_TIMEOUT_MS = 180_000;
/** The message lands just before `load`; this is slack for a slow page. */
const CONFIRM_GRACE_MS = 3000;

export function submitToJotform(
  formId: string,
  fields: Record<string, string>,
  {
    files = {},
    redirects = false,
  }: { files?: Record<string, File[]>; redirects?: boolean } = {},
) {
  const sent = post(formId, fields, files, redirects);
  if (!redirects) return sent;
  const reachable = fetch(SUBMIT_URL, { mode: "no-cors", cache: "no-store" });
  return Promise.all([sent, reachable]).then(() => undefined);
}

function post(
  formId: string,
  fields: Record<string, string>,
  files: Record<string, File[]>,
  redirects: boolean,
) {
  return new Promise<void>((resolve, reject) => {
    const iframe = document.createElement("iframe");
    iframe.name = `jotform-submit-${formId}-${Date.now()}`;
    iframe.title = "Form submission";
    iframe.hidden = true;
    // No allow-top-navigation: Jotform's thank-you page stays in this frame
    // instead of taking over the visitor's page.
    iframe.setAttribute(
      "sandbox",
      "allow-forms allow-scripts allow-same-origin",
    );

    const form = document.createElement("form");
    form.method = "post";
    form.action = `${SUBMIT_URL}${formId}`;
    form.target = iframe.name;
    form.enctype = "multipart/form-data";
    form.acceptCharset = "utf-8";
    form.hidden = true;

    const values: Record<string, string> = {
      formID: formId,
      // Jotform's page script fills this token on load; a native form has to
      // set it itself.
      simple_spc: `${formId}-${formId}`,
      // Jotform's own honeypot: must stay empty.
      website: "",
      submitSource: "form",
      submitDate: String(Date.now()),
      ...fields,
    };
    for (const [name, value] of Object.entries(values)) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }

    let hasFiles = false;
    for (const [name, list] of Object.entries(files)) {
      if (list.length === 0) continue;
      hasFiles = true;
      const transfer = new DataTransfer();
      for (const file of list) transfer.items.add(file);
      const input = document.createElement("input");
      input.type = "file";
      input.name = name;
      input.multiple = true;
      input.files = transfer.files;
      form.appendChild(input);
    }

    let graceTimer: number | undefined;

    const finish = (error?: Error) => {
      window.clearTimeout(timer);
      window.clearTimeout(graceTimer);
      window.removeEventListener("message", onMessage);
      iframe.removeEventListener("load", onLoad);
      // Let the reply finish before removing the frame.
      window.setTimeout(() => {
        form.remove();
        iframe.remove();
      }, 1000);
      if (error) reject(error);
      else resolve();
    };

    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframe.contentWindow) return;
      if (!/^https:\/\/([\w-]+\.)*jotform\.com$/.test(event.origin)) return;
      const text =
        typeof event.data === "string" ? event.data : JSON.stringify(event.data);
      if (text?.includes("submission-completed")) finish();
    };

    const onLoad = () => {
      // Browsers also fire `load` for the empty frame. Any reply is
      // cross-origin, so its location cannot be read.
      try {
        if (iframe.contentWindow?.location.href === "about:blank") return;
      } catch {
        // Cross-origin: a reply, or an error page.
      }
      if (redirects) {
        finish();
        return;
      }
      window.clearTimeout(graceTimer);
      graceTimer = window.setTimeout(
        () => finish(new Error("Jotform did not confirm the submission")),
        CONFIRM_GRACE_MS,
      );
    };

    const timer = window.setTimeout(
      () => finish(new Error("Jotform submission timed out")),
      hasFiles ? UPLOAD_TIMEOUT_MS : TIMEOUT_MS,
    );

    window.addEventListener("message", onMessage);
    document.body.append(iframe, form);
    iframe.addEventListener("load", onLoad);
    form.submit();
  });
}
