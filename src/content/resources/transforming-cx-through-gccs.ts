import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const gccCxCard = (person: string) =>
  interviewCard("transforming-cx-through-gccs", person);

/** Copy transcribed from
    researchnxt.com/bambooreports/transforming-cx-through-gcc-ebook/. That page
    is an eBook landing rather than a research microsite: it carries no
    Jotform of its own, so the eBook's own form id is used, and its "This
    E-book will acquaint you with" bullets stand in for the chapter band. */
export const transformingCxThroughGccs: ReportLanding = {
  slug: "transforming-cx-through-gccs",
  published: "2024-04-02",
  metaTitle: "Transforming CX through GCCs",
  metaDescription:
    "How top global brands tech-enable their digital customer experience through the Indian GCC model, with real-world use cases and insights from GCC leaders.",

  hero: {
    title: "Transforming CX through GCCs",
    lede: "How top global brands tech-enable their digital customer experience through the Indian GCC model",
    cover: "/covers/transforming-cx-through-gccs-hero.webp",
    coverAlt: "Cover of the Transforming CX through GCCs eBook",
  },

  cardImage: "/covers/transforming-cx-through-gccs-card.webp",
  cardPortrait: "/covers/transforming-cx-through-gccs-portrait.webp",

  download: { jotformId: "241762483249463" },

  description: [
    "Are you a global enterprise looking to upgrade your Digital CX game through the India shared service centers?",
    "This eBook explores **how top global brands tech-enable their digital customer experience through the Indian GCC model**, with the potential of the in-house GCC model, real-world use cases, and actionable insights gathered from the leaders running them.",
  ],

  expect: {
    title: "This eBook will acquaint you with",
    sections: [
      /* Hard-wrapped to three lines apiece, matching the other landings. */
      {
        name: "Potential",
        description:
          "Exploration of the potential\nof GCCs in the\nDigital CX space",
        image: "/report-sections/gcccx-potential.png",
      },
      {
        name: "Use cases",
        description:
          "Use cases of Indian GCCs\nempowering CX for\nGlobal Enterprises",
        image: "/report-sections/gcccx-use-cases.png",
      },
      {
        name: "Insights",
        description:
          "Actionable insights by\nKey Opinion Leaders\nof Indian GCCs",
        image: "/report-sections/gcccx-insights.png",
      },
    ],
  },

  quickReads: {
    title: "Quick reads",
    items: [
      {
        title:
          "2024 Outlook on Maturing Digital CX and the Role of Indian GCCs",
        href: "/resources/insights/transforming-cx-through-gccs/indian-gccs-digital-cx-outlook-2024",
        image:
          "/insights/transforming-cx-through-gccs/indian-gccs-digital-cx-outlook-2024.webp",
      },
    ],
  },

  /* One flat list on the source page, so a single group and no tab rail. */
  expertInsights: {
    title: "Insights shared by GCC leaders",
    groups: [
      {
        stage: "GCC leaders",
        items: [
          "geetanjali-chugh-kothari",
          "vivek-veeraraghavan",
          "vineet-dwivedi",
          "sharda-nenwani-gupta",
        ].map(gccCxCard),
      },
    ],
  },

  /* The source page runs these as plain text testimonials under "View
     Insights shared by GCC Leaders", not baked quote cards, so there is no
     artwork to carry and the copy is quoted as written, American spellings
     included. Attributions are as the page states them: Sharda's testimonial
     names no company (her interview record says GBS Bayer India) and styles
     her role differently from that record; both carried as published. */
  voices: {
    items: [
      {
        quote:
          "We should ensure that the change is adopted well both in the customer experience ecosystem and within the organization to consider any digital transformation initiative effective",
        portrait: "/voices/transforming-cx-through-gccs/vineet-dwivedi.webp",
        name: "Vineet Dwivedi",
        role: "Global Head",
        company: "Alcon Global Services",
      },
      {
        quote:
          "The hybrid model of in-house capabilities and specialized third-party expertise enables us to navigate the complexities of digital transformation effectively",
        portrait: "/voices/transforming-cx-through-gccs/sharda-nenwani-gupta.webp",
        name: "Sharda Nenwani Gupta",
        role: "MD & Global Business Services Head, India",
      },
      {
        quote:
          "From the perspective of improving awareness and customer experience (CX) levels, insurers will focus on expanding their reach through API plug-ins and integrate more self-service options across their digital platforms",
        portrait: "/voices/transforming-cx-through-gccs/geetanjali-chugh-kothari.webp",
        name: "Geetanjali Chugh Kothari",
        role: "CMO",
        company: "Future Generali India Life Insurance",
      },
      {
        quote:
          "We should evaluate the actual need for something to be automated and not just for the sake of it; otherwise, we will end up automating a bad process",
        portrait: "/voices/transforming-cx-through-gccs/vivek-veeraraghavan.webp",
        name: "Vivek Veeraraghavan",
        role: "SVP of Digital Transformation APAC",
        company: "Northern Trust",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "GCC insights by",
      name: "Bamboo Reports",
      logo: "/logos/trusted/bamboo-reports.svg",
    },
    partnerLabel: "Research partner",
  },
};
