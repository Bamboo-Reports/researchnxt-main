import { eventCard, interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const cmCard = (person: string) =>
  interviewCard("content-marketing-done-right", person);

/** Copy transcribed from
    researchnxt.com/research-report/content-marketing-done-right-trends-and-best-practices-report/.
    That page lists its findings as short labels under "Report Highlights" and
    runs no chapter band, so the landing carries `highlights` and no `expect`.
    It also carries its own Jotform, distinct from the one the interviews and
    articles use, so the id here is the landing's own. */
export const contentMarketingDoneRight: ReportLanding = {
  slug: "content-marketing-done-right",
  published: "2019-11-28",
  metaTitle: "Content Marketing Done Right: Trends and Best Practices Report",
  metaDescription:
    "The state of content marketing in India, with the first of its kind Content Marketing Technology Stack for the Indian market, a maturity model, and B2B against B2C trends.",

  hero: {
    title: "Content Marketing Done Right",
    lede: "Trends and best practices in Indian content marketing, 2020",
    cover: "/covers/content-marketing-done-right-hero.webp",
    coverAlt: "Cover of the Content Marketing Done Right report",
  },

  cardImage: "/covers/content-marketing-done-right-card.png",
  cardPortrait: "/covers/content-marketing-done-right-portrait.webp",

  download: { jotformId: "90447985712467" },

  description: [
    "Content marketing continues to have a very impactful influence on the decision to purchase a company's product or services. Marketers are increasingly using content marketing tactics, along with technology, to better engage with their buyers to educate, update, and guide them.",
    "To understand the buzz around the growing popularity of content marketing, we at Research NXT conducted **in-depth market research to compile key data points** to learn the current state of content marketing in India.",
  ],

  highlights: {
    title: "Report highlights",
    items: [
      "First of its kind Content Marketing Technology Stack for the Indian market",
      "93% of Indian marketers use content marketing as an audience engagement strategy",
      "37% consider social media the most effective channel to reach the target audience",
      "80% of video production is outsourced by Indian marketers",
      "60% of survey participants plan to implement a content marketing strategy in 2020",
    ],
  },

  quickReads: {
    title: "Insights",
    items: [
      {
        title: "Evolution of Content Marketing in India",
        href: "/resources/insights/content-marketing-done-right/evolution-of-content-marketing-in-india",
        image:
          "/insights/content-marketing-done-right/evolution-of-content-marketing-in-india.jpg",
      },
      {
        title: "How to Combine your Social Media and Content Marketing",
        href: "/resources/insights/content-marketing-done-right/combine-your-social-media-and-content-marketing",
        image:
          "/insights/content-marketing-done-right/combine-your-social-media-and-content-marketing.jpg",
      },
      {
        title: "How Content Marketing Impacts Your SEO Strategy",
        href: "/resources/insights/content-marketing-done-right/how-content-marketing-impacts-your-seo-strategy",
        image:
          "/insights/content-marketing-done-right/how-content-marketing-impacts-your-seo-strategy.jpg",
      },
      {
        title: "Best Practices for Your 2019 Content Marketing Strategy",
        href: "/resources/insights/content-marketing-done-right/best-practices-for-your-2019-content-marketing-strategy",
        image:
          "/insights/content-marketing-done-right/best-practices-for-your-2019-content-marketing-strategy.jpg",
      },
      {
        title: "Content Marketing and CRM: The Keys to Boost Email Campaigns",
        href: "/resources/insights/content-marketing-done-right/content-marketing-and-crm-boost-email-campaigns",
        image:
          "/insights/content-marketing-done-right/content-marketing-and-crm-boost-email-campaigns.jpg",
      },
      {
        title: "7 Must-have Features for Content Marketing System",
        href: "/resources/insights/content-marketing-done-right/7-must-have-features-for-a-content-marketing-system",
        image:
          "/insights/content-marketing-done-right/7-must-have-features-for-a-content-marketing-system.jpg",
      },
      {
        title: "How to implement a killer Omni-channel marketing strategy",
        href: "/resources/insights/content-marketing-done-right/how-to-implement-a-killer-omni-channel-marketing-strategy",
        image:
          "/insights/content-marketing-done-right/how-to-implement-a-killer-omni-channel-marketing-strategy.webp",
      },
    ],
  },

  /* One flat list on the source page, so a single group and no tab rail. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "Marketing leaders",
        items: [
          "ranjit-behera",
          "sooraj-divakaran",
          "apurva-chamaria",
          "amit-kapoor",
          "gaurav-suri",
          /* Two more interviews from the same 2019 series that the source
             landing does not list in its Experts View band, but which belong
             to this programme and are published under it. */
          "rickard-lawson",
          "allison-munro",
        ].map(cmCard),
      },
    ],
  },

  spotlights: [
    {
      title: "Check out the launch event",
      description:
        "The Content Marketing Report 2020 was launched at NASSCOM's flagship one-day event, NASSCOM MarTech, on 28 November 2019 at Courtyard by Marriott, Mumbai.",
      linkLabel: "See the event",
      card: eventCard(
        "content-marketing-done-right",
        "content-marketing-report-launch",
      ),
    },
  ],
};
