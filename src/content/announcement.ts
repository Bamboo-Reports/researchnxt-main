import { site } from "@/config/site";

/**
 * The announcement bar pinned above the navbar, currently promoting the
 * India GCC Momentum Report on Bamboo Reports, mirroring the strip on
 * bambooreports.com. Drop the export from the navbar to retire it when the
 * campaign ends.
 */
export const announcement = {
  message: "The India GCC Momentum Report: every GCC move, tracked.",
  /** Shorter line for narrow viewports. */
  messageShort: "India GCC Momentum Report.",
  cta: "Download for free",
  ctaShort: "Download",
  href: `${site.bambooReports}reports/india-gcc-momentum-report-december-2026?src=rnxt-announce`,
} as const;
