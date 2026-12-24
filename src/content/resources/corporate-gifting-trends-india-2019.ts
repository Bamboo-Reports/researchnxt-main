import type { ReportLanding } from "./types";

/** Copy transcribed from
    researchnxt.com/microsite/corporate-gifting-trends-report-india-2019/.
    The source page runs a description, six highlights and the download form,
    and links nothing. Its "Table of Content" band is empty on the live page,
    so there is no contents list to carry. The cover artwork carries a GIFTEX
    mark, but the page runs no credit band, so none is invented here. */
export const corporateGiftingTrendsIndia2019: ReportLanding = {
  slug: "corporate-gifting-trends-india-2019",
  published: "2019-03-01",
  metaTitle: "Corporate Gifting Trends Report: India, 2019",
  metaDescription:
    "How Indian companies buy corporate gifts: budgets, spend per unit, the sectors buying most, what buyers weigh, and the gap between where sellers list and where buyers buy.",

  hero: {
    title: "Corporate Gifting Trends Report: India, 2019",
    lede: "Trends in the Indian corporate gifting industry",
    cover: "/covers/corporate-gifting-trends-india-2019-hero.webp",
    coverAlt:
      "Cover of the Corporate Gifting Trends Report: India, 2019 on a tablet",
  },

  cardImage: "/covers/corporate-gifting-trends-india-2019-card.png",
  cardPortrait: "/covers/corporate-gifting-trends-india-2019-portrait.webp",

  download: { jotformId: "83171595973469" },

  description: [
    "The gifting industry in India has registered strong growth over the past decade, thanks to consumers' rising income levels and ambitions. Of the overall industry, the corporate sector enjoys the lion's share.",
    "It is of utmost importance for an organisation to make sure they keep in touch with their customers, to nurture the relationship and encourage future business. This is the reason why **corporate gifting has become an integral part of the marketing and branding efforts** of many companies. Along with customers, gifting has also been part of employee rewards and recognition programmes across many corporations in India.",
  ],

  highlights: {
    title: "Report highlights",
    items: [
      "67% of respondents have a well-defined budget for corporate gifting",
      "37% of respondents spend an average of INR 500 to 1,000 per unit on corporate gifts",
      "Pharma is the top buyer of corporate gifts, followed by BFSI, TTHL and IT",
      "73% of respondents consider innovation and packaging very important while buying corporate gifts",
      "68% of sellers list their products on online portals like Amazon and Flipkart, while only 29% of buyers buy from online venues",
      "64% of respondents consider quality of participants the most important factor when considering a gifting exhibition",
    ],
  },
};
