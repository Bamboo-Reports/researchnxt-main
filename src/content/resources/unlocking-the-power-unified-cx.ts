import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const ucxCard = (person: string) =>
  interviewCard("unlocking-the-power-unified-cx", person);

/** Copy transcribed from
    researchnxt.com/microsite/unlocking-the-power-of-unified-cx/ (its English
    face; the microsite's Arabic toggle and Arabic content are not carried). */
export const unlockingThePowerUnifiedCX: ReportLanding = {
  slug: "unlocking-the-power-unified-cx",
  published: "2025-02-06",
  metaTitle: "Unlocking the Power of Unified CX",
  metaDescription:
    "Explore the latest insights, strategies and innovations driving customer centric transformations in Qatar, from 100 survey responses and 6 expert interviews.",

  hero: {
    title: "Unlocking the Power of Unified CX",
    lede: "Explore the latest insights, strategies and innovations driving customer centric transformations in Qatar",
    cover: "/covers/unlocking-the-power-unified-cx-hero.webp",
    coverAlt: "Cover of the Unlocking the Power of Unified CX report",
  },

  cardImage: "/covers/unlocking-the-power-unified-cx-card.webp",
  cardPortrait: "/covers/unlocking-the-power-unified-cx-portrait.webp",

  download: { jotformId: "250201862296454" },

  description: [
    "**Unlocking the Power of Unified Customer Experience** is a practical handbook designed to empower businesses in Qatar to create seamless and consistent customer experiences across touchpoints.",
    "Built on insights from **100 survey responses** and **6 expert interviews** across industries like BFSI, retail, education, and hospitality, this guide offers actionable strategies to achieve Unified CX. Sponsored by Zoho CRM Plus and enriched with secondary research, it provides a deep dive into innovative trends, best practices, and real-world examples shaping CX in Qatar.",
  ],

  expect: {
    title: "What to expect from the report",
    sections: [
      /* Hard-wrapped to three lines apiece, matching the other landings. */
      {
        name: "Insights",
        description:
          "Explore how Qatari businesses are\nadopting Unified CX strategies to create\nseamless customer journeys across touchpoints",
        image: "/report-sections/ucx-insights.png",
      },
      {
        name: "Challenges & Solutions",
        description:
          "Understand the regional challenges\nof achieving Unified CX and discover\nactionable strategies to overcome them",
        image: "/report-sections/ucx-challenges.png",
      },
      {
        name: "Trends",
        description:
          "Learn about the latest trends,\ncutting-edge technologies and best practices\ndriving Unified CX, centered in Qatar",
        image: "/report-sections/ucx-trends.png",
      },
    ],
  },

  quickReads: {
    title: "Quick reads for unlocking the power of unified CX",
    items: [
      {
        title:
          "Unified Customer Experience: The Next Frontier for Businesses in Qatar",
        href: "/resources/insights/unlocking-the-power-unified-cx/unified-customer-experience-the-next-frontier-for-businesses-in-qatar",
        image:
          "/insights/unlocking-the-power-unified-cx/unified-customer-experience-the-next-frontier-for-businesses-in-qatar.webp",
      },
    ],
  },

  /* One flat list on the microsite, so a single group; the template renders
     it as a plain grid rather than a one-tab rail. */
  expertInsights: {
    title: "Insights shared by industry professionals",
    groups: [
      {
        stage: "Industry professionals",
        items: [
          "asish-chathanath",
          "harshil-shah",
          "mohamed-rabie",
          "ahmed-badr",
          "vaishnavi-soundarrajan",
        ].map(ucxCard),
      },
    ],
  },

  voices: {
    items: [
      {
        image:
          "/voices/unlocking-the-power-unified-cx/vaishnavi-soundarrajan.webp",
        quote:
          "We want to understand how the Qatari market perceives customer experience, and provide businesses in the region with a valuable resource to understand the current state of customer experience.",
        name: "Vaishnavi Soundarrajan",
        role: "Regional Manager of Marketing, MEA",
        company: "Zoho",
      },
      {
        image: "/voices/unlocking-the-power-unified-cx/asish-chathanath.webp",
        quote:
          "I'm particularly interested in understanding how new technologies, especially AI, can transform marketing in the medical industry.",
        name: "Asish Chathanath",
        role: "IT Manager",
        company: "Marble Medical Hospital",
      },
      {
        image: "/voices/unlocking-the-power-unified-cx/mohamed-rabie.webp",
        quote:
          "I expect this report to provide actionable insights for startups on implementing and scaling unified CX strategies.",
        name: "Mohamed Rabie",
        role: "Programs Manager",
        company: "Risin Ventures",
      },
      {
        image: "/voices/unlocking-the-power-unified-cx/ahmed-badr.webp",
        quote:
          "Businesses should focus on leveraging AI-powered insights, adopting hyper-personalisation, embracing predictive analytics, and investing in customer-centricity.",
        name: "Ahmed Badr",
        role: "Director of Sales and Business Development",
        company: "MBK Holding",
      },
      {
        image: "/voices/unlocking-the-power-unified-cx/harshil-shah.webp",
        quote:
          "By keeping the customer at the centre and regularly assessing our strategies, we can ensure that we are always evolving to meet their expectations.",
        name: "Harshil Shah",
        role: "Assistant Manager, IT",
        company: "Lals Group",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "Research sponsor",
      name: "Zoho CRM Plus",
      logos: [
        { name: "Zoho", logo: "/logos/trusted/zoho.svg" },
        { name: "Zoho CRM Plus", logo: "/logos/trusted/zoho-crmplus.svg" },
      ],
    },
    partnerLabel: "Research partner",
  },
};
