import { redirectMap } from "./src/config/redirects.mjs";

/** @typedef {import("next").NextConfig} NextConfig */

/** @type {NextConfig} */
const nextConfig = {
  async redirects() {
    return redirectMap.map((entry) => ({ ...entry, permanent: true }));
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
