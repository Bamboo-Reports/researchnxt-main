/**
 * Reports & whitepapers: the report landing pages.
 *
 * Every report gets its own page under /resources/reports-whitepapers/[slug],
 * all rendered by one template. One module per report, named after its slug,
 * and this file is the registry, the library shelf and the lookups.
 */

import { projectRank } from "@/content/project-order";
import { abmBestPracticesIndia2018 } from "./abm-best-practices-report-india-2018";
import { aiLedPersonalization } from "./ai-led-personalization";
import { automationCampaignManagement } from "./automation-campaign-management";
import { b2cMarketingAutomationIndia2017 } from "./b2c-marketing-automation-india-2017";
import { cloudComputingNewNormal } from "./cloud-computing-new-normal-beyond";
import { contentMarketingDoneRight } from "./content-marketing-done-right";
import { corporateGiftingTrendsIndia2019 } from "./corporate-gifting-trends-india-2019";
import { etutoringBestPracticesWhitepaper2016 } from "./etutoring-best-practices-whitepaper-2016";
import { implementorsGuideToAI } from "./implementors-guide-to-ai";
import { navigatingCorporateCommute } from "./navigating-corporate-commute-for-gccs-in-india";
import { publishersGuideToSmarterMonetization } from "./publishers-guide-to-smarter-monetization";
import { southEastAsiaResponseGuide } from "./south-east-asia-response-guide";
import { stateOfConsumerEngagementGcc2019 } from "./state-of-consumer-engagement-gcc-2019";
import { transformingCxThroughGccs } from "./transforming-cx-through-gccs";
import { unlockingThePowerUnifiedCX } from "./unlocking-the-power-unified-cx";
import type { ReportLanding } from "./types";

export type { ReportCardItem, ReportLanding } from "./types";

/** Every report landing, shelved in `projectOrder`. */
export const reportLandings: ReportLanding[] = [
  implementorsGuideToAI,
  automationCampaignManagement,
  unlockingThePowerUnifiedCX,
  navigatingCorporateCommute,
  transformingCxThroughGccs,
  cloudComputingNewNormal,
  southEastAsiaResponseGuide,
  aiLedPersonalization,
  contentMarketingDoneRight,
  stateOfConsumerEngagementGcc2019,
  abmBestPracticesIndia2018,
  b2cMarketingAutomationIndia2017,
  publishersGuideToSmarterMonetization,
  corporateGiftingTrendsIndia2019,
  etutoringBestPracticesWhitepaper2016,
].sort((a, b) => projectRank(a.slug) - projectRank(b.slug));

export function getReportLanding(slug: string) {
  return reportLandings.find((report) => report.slug === slug);
}

/* ---------------------------------------------------------------------------
   The reports-whitepapers library shelf. Most entries are report landings;
   an edition entry is an industry cut of a report whose full story lives in
   an insights article, so its card links straight there instead of to a
   landing of its own.
--------------------------------------------------------------------------- */

export type ReportShelfItem = {
  title: string;
  href: string;
  /** Portrait cover (A4, 210:297) under /public. */
  portrait?: string;
  /** Landscape fallback, letterboxed on a muted plate, when no portrait exists. */
  cardImage?: string;
};

/** Industry editions of the Implementor's Guide to AI, shelved after it. */
const implementorsGuideEditions: ReportShelfItem[] = [
  {
    title: "Implementor's Guide to AI: Financial Edition",
    href: "/resources/insights/implementors-guide-to-ai/finance-leaders-transition-from-caution-to-customer-centric-scale",
    portrait: "/covers/implementors-guide-to-ai-finance-edition-portrait.webp",
  },
  {
    title: "Implementor's Guide to AI: Manufacturing Edition",
    href: "/resources/insights/implementors-guide-to-ai/manufacturing-automotive-energy-leaders-move-from-pilots-to-scale",
    portrait:
      "/covers/implementors-guide-to-ai-manufacturing-edition-portrait.webp",
  },
  {
    title: "Implementor's Guide to AI: Retail & Consumer Goods Edition",
    href: "/resources/insights/implementors-guide-to-ai/retail-consumer-goods-leaders-shift-from-experiments-to-loyalty-led-scale",
    portrait:
      "/covers/implementors-guide-to-ai-retail-consumer-goods-edition-portrait.webp",
  },
];

export const reportShelf: ReportShelfItem[] = reportLandings.flatMap(
  (report) => {
    const entry: ReportShelfItem = {
      title: report.hero.title,
      href: `/resources/reports-whitepapers/${report.slug}`,
      portrait: report.cardPortrait,
      cardImage: report.cardImage,
    };
    return report.slug === "implementors-guide-to-ai"
      ? [entry, ...implementorsGuideEditions]
      : [entry];
  },
);

/**
 * The first reports on the shelf, in `projectOrder`. The home page's "Latest
 * reports" band reads this, so adding a landing is enough to update it.
 */
export function latestReports(count: number) {
  return reportLandings.slice(0, count);
}

/**
 * The bar pinned to the bottom of an interview or article on narrow screens,
 * where the download form sits below the text instead of beside it.
 */
export const downloadBar = {
  cta: "Get the full report",
} as const;

/** Copy for the /resources/reports-whitepapers listing page. */
export const reportsLibrary = {
  title: "Reports & whitepapers",
  lede: "Original research reports and whitepapers for business and marketing leaders.",
  cardCta: "View the report",
  empty: "No reports are published yet. New research lands here as programmes complete.",
} as const;
