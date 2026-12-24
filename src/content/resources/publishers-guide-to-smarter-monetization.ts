import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const publisherCard = (person: string) =>
  interviewCard("publishers-guide-to-smarter-monetization", person);

/** Copy transcribed from
    researchnxt.com/research-report/a-publishers-guide-to-smarter-monetization-ad-revenue-optimization-techniques-2020/.
    The smallest of the migrated landings: the source page is a description, two
    highlights and the download form, with no interviews, articles, event, case
    study or sponsor, so this landing carries nothing that the page does not. */
export const publishersGuideToSmarterMonetization: ReportLanding = {
  slug: "publishers-guide-to-smarter-monetization",
  published: "2020-02-01",
  metaTitle: "A Publisher's Guide to Smarter Monetization",
  metaDescription:
    "Ad revenue optimization techniques for 2020: the top three ways to inform your ad strategy, from market trends, analysis of ad solutions and the data behind them.",

  hero: {
    title: "A Publisher's Guide to Smarter Monetization",
    lede: "Ad revenue optimization techniques 2020",
    cover: "/covers/publishers-guide-to-smarter-monetization-hero.webp",
    coverAlt:
      "Cover of A Publisher's Guide to Smarter Monetization on a tablet",
  },

  cardImage: "/covers/publishers-guide-to-smarter-monetization-card.png",
  cardPortrait: "/covers/publishers-guide-to-smarter-monetization-portrait.webp",

  download: { jotformId: "200331930902443" },

  description: [
    "Monetization through ads can be tricky and time-consuming. With new products and services being advertised in the market daily, it can get difficult to create an effective strategy to drive maximum revenues.",
    "With this guide, we help you understand the **top three ways in which you can inform your ad strategy in 2020**. Through in-depth research on market trends, analysis of various ad solutions and relevant data, we have charted a roadmap that will not only help create a revenue plan that works for you, but also offer the right advice to help you sustain and eventually scale your strategy.",
  ],

  highlights: {
    title: "Report highlights",
    items: [
      "$385 billion worth of ad budgets are open for publishers to tap into in 2020",
      "100% more to be invested in digital ads compared with traditional media by 2023",
    ],
  },

  /* The source page links no interviews, but one from this programme is
     published under it, so it gets a band. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "Platform view",
        items: ["rajesh-pantina"].map(publisherCard),
      },
    ],
  },
};
