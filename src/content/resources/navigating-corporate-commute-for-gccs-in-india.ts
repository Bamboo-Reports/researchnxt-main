import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const gccCard = (person: string) =>
  interviewCard("navigating-corporate-commute-for-gccs-in-india", person);

/** Copy transcribed from
    researchnxt.com/microsite/navigating-corporate-commute-for-gccs-in-india/ */
export const navigatingCorporateCommute: ReportLanding = {
  slug: "navigating-corporate-commute-for-gccs-in-india",
  published: "2026-02-13",
  metaTitle: "Navigating Corporate Commute for GCCs in India",
  metaDescription:
    "How India's global capability centres can move employee transport beyond fragmented, manual processes, with commute maturity benchmarks and data-driven insights.",

  hero: {
    title: "Navigating Corporate Commute for GCCs in India",
    lede: "Benchmark commute maturity across India's global capability centres and reimagine employee transport as a driver of productivity and growth",
    cover: "/covers/navigating-corporate-commute-for-gccs-in-india-hero.webp",
    coverAlt:
      "Cover of the Navigating Corporate Commute for GCCs in India report",
  },

  cardImage: "/covers/navigating-corporate-commute-for-gccs-in-india-card.webp",
  cardPortrait: "/covers/navigating-corporate-commute-for-gccs-in-india-portrait.webp",

  download: { jotformId: "260490193043452" },

  description: [
    "For India's Global Capability Centers, employee commute has become a complex ecosystem that influences operational efficiency, talent retention, and the bottom line. Too often, it remains siloed between HR, Facilities, and Finance, treated as a costly necessity instead of a strategic asset.",
    "**Navigating Corporate Commute for GCCs in India** examines the current state of commute maturity across the industry and offers benchmarks with data-driven insights. It shows how organisations can move beyond fragmented, manual processes and reimagine employee transport as a driver of productivity, satisfaction, and measurable business growth.",
  ],

  expect: {
    title: "What to expect from the report",
    sections: [
      /* Hard-wrapped to three lines apiece, matching the other landings. */
      {
        name: "Landscape & Maturity",
        description:
          "Analyse the current GCC commute\nlandscape. Benchmark your maturity\nto find strategic paths for growth",
        image: "/report-sections/gcc-landscape.png",
      },
      {
        name: "Strategic Gap Analysis",
        description:
          "Pinpoint hidden operational and\nstrategic gaps. Learn proven solutions\nand methods from industry leaders",
        image: "/report-sections/gcc-gap-analysis.png",
      },
      {
        name: "Future-Ready Framework",
        description:
          "Explore the future of commute with AI\nand SuperApps. Turn your transport from\na cost centre into a strategic asset",
        image: "/report-sections/gcc-framework.png",
      },
    ],
  },

  quickReads: {
    title: "Quick reads",
    items: [
      {
        title:
          "Rethinking the Daily Commute: Why Unified Mobility Is Becoming a Strategic Priority for GCCs in India",
        href: "/resources/insights/navigating-corporate-commute-for-gccs-in-india/rethinking-the-daily-commute",
        image:
          "/insights/navigating-corporate-commute-for-gccs-in-india/rethinking-the-daily-commute.jpg",
      },
    ],
  },

  /* One flat list on the microsite, so a single group and no tab rail. */
  expertInsights: {
    title: "Insights shared by experts",
    groups: [
      {
        stage: "Experts",
        items: [
          "protick-basu",
          "garvita-sandhu",
          "abhishek-patel",
          "aditya-gupta",
          "ashis-jain",
        ].map(gccCard),
      },
    ],
  },

  voices: {
    items: [
      {
        image:
          "/voices/navigating-corporate-commute-for-gccs-in-india/abhishek-patel.webp",
        quote:
          "For readers, the report should enable informed decision-making and help keep our transport program safe, compliant, and future-ready.",
        name: "Abhishek Patel",
        role: "Sr. Manager, Workplace Operations",
        company: "Searce Technologies Inc.",
      },
      {
        image:
          "/voices/navigating-corporate-commute-for-gccs-in-india/aditya-gupta.webp",
        quote:
          "This report highlights that transport operations are not just a logistical function but a critical component of employee well-being, business continuity, and organizational trust.",
        name: "Aditya Gupta",
        role: "Head of Administration",
        company: "NEC Corp.",
      },
      {
        image:
          "/voices/navigating-corporate-commute-for-gccs-in-india/ashis-jain.webp",
        quote:
          "Readers will be able to understand what other industry peers are up to, while also enabling solution providers to design their solutions around customer pain points, challenges, and aspirational wish lists.",
        name: "Ashis Jain",
        role: "Director, Procurement",
        company: "Vesuvius India Ltd.",
      },
      {
        image:
          "/voices/navigating-corporate-commute-for-gccs-in-india/garvita-sandhu.webp",
        quote:
          "It should help decision-makers understand how employee commute programs are evolving from traditional models to more technology-enabled",
        name: "Garvita Sandhu",
        role: "Director, Administration",
        company: "PayU B.V.",
      },
      {
        image:
          "/voices/navigating-corporate-commute-for-gccs-in-india/protick-basu.webp",
        quote:
          "The report should help leaders understand where they stand today and how employee transport impacts real business outcomes.",
        name: "Protick Basu",
        role: "Vice President, Workspace",
        company: "ANSR Inc",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "Research sponsor",
      name: "Routematic",
      logo: "/logos/trusted/routematic.png",
    },
    partnerLabel: "Research partner",
  },
};
