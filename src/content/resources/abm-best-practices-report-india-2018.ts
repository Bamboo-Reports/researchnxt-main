import { interviewCard, successStoryCard } from "./cards";
import type { ReportLanding } from "./types";

const abmCard = (person: string) =>
  interviewCard("abm-best-practices-report-india-2018", person);

/** Copy transcribed from
    researchnxt.com/microsite/abm-best-practices-report-india-2018/. Like the
    2019 GCC microsite it runs no chapter band, listing its findings as short
    labels under "Reports Highlights" and its own facts beside them. Its
    "Client Testimonial" is the InsideView story, carried here as the one voice
    card it is and published in full under Success stories. */
export const abmBestPracticesIndia2018: ReportLanding = {
  slug: "abm-best-practices-report-india-2018",
  published: "2018-06-30",
  metaTitle: "ABM Best Practices Report: India, 2018",
  metaDescription:
    "A definitive guide for every B2B marketer, from conversations with more than 100 Indian B2B marketing leaders: ABM adoption, effectiveness, the tech stack, and aligning sales with marketing.",

  hero: {
    title: "ABM Best Practices Report: India, 2018",
    lede: "A definitive guide for every B2B marketer",
    cover: "/covers/abm-best-practices-report-india-2018-hero.webp",
    coverAlt:
      "Cover of the ABM Best Practices Report: India, 2018, in print and on a tablet",
  },

  cardImage: "/covers/abm-best-practices-report-india-2018-card.png",
  cardPortrait: "/covers/abm-best-practices-report-india-2018-portrait.webp",

  download: { jotformId: "80661672684465" },

  description: [
    "In this report, we identified what you need to know to make the most of your ABM efforts, and where you can find further opportunities for competitive advantage.",
    "This research was conducted over two months, during which we connected with **more than 100 Indian B2B marketing leaders** to discuss their views on ABM. This comprehensive guide details the concept of ABM to simplify the process of its implementation.",
  ],

  highlights: {
    title: "Report highlights",
    items: [
      "62% of survey participants have already implemented ABM in their marketing strategy",
      "50% of those who have not implemented ABM intend to do it next year",
      "83% find ABM to be extremely or somewhat effective",
      "51% of respondents optimised their marketing programmes for target accounts with ABM",
      "65% of participants use CRM as part of the ABM tech stack",
      "44% of respondents said that to align sales and marketing, both should collaborate to build a healthy pipeline",
    ],
  },

  facts: [
    { label: "Research focus", value: "B2B" },
    {
      label: "Engagement",
      value: "Interviews, virtual event, social media promotion",
    },
    { label: "Geography", value: "India" },
    { label: "Timeframe of research", value: "May 2018 to June 2018" },
  ],

  quickReads: {
    title: "Blogs",
    items: [
      {
        title:
          "Account Based Marketing Essentials: Steps to Define your Key Accounts",
        href: "/resources/insights/abm-best-practices-report-india-2018/steps-to-define-your-key-accounts",
        image:
          "/insights/abm-best-practices-report-india-2018/steps-to-define-your-key-accounts.webp",
      },
      {
        title: "How to implement an effective Account Based Marketing Strategy",
        href: "/resources/insights/abm-best-practices-report-india-2018/how-to-implement-an-effective-abm-strategy",
        image:
          "/insights/abm-best-practices-report-india-2018/how-to-implement-an-effective-abm-strategy.jpg",
      },
    ],
  },

  /* One flat list on the source page, so a single group and no tab rail. */
  expertInsights: {
    title: "Interviews",
    groups: [
      {
        stage: "Marketing leaders",
        items: [
          "ojas-kulkarni",
          "sushant-shetty",
          "diptarup-chakraborti",
          "satinder-juneja",
        ].map(abmCard),
      },
    ],
  },

  /* No voices band. The one card here was the case study's poster artwork with
     the sentence baked into it read out as a quote, but that sentence is on
     neither source page: "Sesha Rao" appears nowhere on the ABM case study.
     See PROGRESS.md. */

  spotlights: [
    {
      title: "Client success story",
      description:
        "InsideView commissioned this research to understand the growth of ABM in the Indian market. The full case study covers what the research delivered.",
      linkLabel: "Read the story",
      card: successStoryCard(
        "abm-best-practices-report-india-2018",
        "insideview",
      ),
    },
  ],

  credits: {
    sponsor: {
      label: "In association with",
      name: "InsideView",
      /* The supplied full lockup, replacing a 417x92 crop. */
      logo: "/logos/trusted/insideview-lockup.png",
    },
    partnerLabel: "Research partner",
  },
};
