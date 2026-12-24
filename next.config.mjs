import { redirectMap } from "./src/config/redirects.mjs";

/** @typedef {import("next").NextConfig} NextConfig */

/**
 * Sent with every response. HSTS covers this host only: the other subdomains
 * are not served from here. The host already sends a Content-Security-Policy
 * of its own (`upgrade-insecure-requests`), so framing is limited with
 * X-Frame-Options rather than a second policy.
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=15552000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

/** @type {NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // One address for the site. First, so a legacy URL on www moves host
      // before the map below sends it to its new path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.researchnxt.com" }],
        destination: "https://researchnxt.com/:path*",
        permanent: true,
      },
      ...redirectMap.map((entry) => ({ ...entry, permanent: true })),
    ];
  },
  // Static HTML exports served from public/ at a clean URL. Next serves no
  // directory index, so the bare path is mapped to the export's entry file;
  // the entry page's <base href> keeps its relative page links in the folder.
  async rewrites() {
    return [
      {
        source: "/resources/reports-whitepapers/ai-led-personalization/report",
        destination:
          "/resources/reports-whitepapers/ai-led-personalization/report/ai-led-personalization.html",
      },
    ];
  },
};

export default nextConfig;
