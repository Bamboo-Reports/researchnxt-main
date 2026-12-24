import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const seaCard = (person: string) =>
  interviewCard("south-east-asia-response-guide", person);

/** Copy transcribed from
    researchnxt.com/microsite/business-strategy-2021/. Structurally the odd one
    out: no chapter band, a ten-item "Reports Highlights" list instead, two
    sponsors under "Brought to you by", quote cards carried as text beside
    speaker photographs, and a launch event sitting alongside the two articles
    in the quick reads. It carries no Jotform, so the landing uses the
    project's 2021 report form. */
export const southEastAsiaResponseGuide: ReportLanding = {
  slug: "south-east-asia-response-guide",
  published: "2021-07-08",
  metaTitle: "Southeast Asia Response Guide 2021",
  metaDescription:
    "The Best of Business Strategies In The New Normal: bounce-back strategies for emerging industries and business functions across Southeast Asia.",

  hero: {
    title: "Southeast Asia Response Guide 2021",
    lede: "The Best of Business Strategies In The New Normal",
    cover: "/covers/south-east-asia-response-guide-hero.webp",
    coverAlt: "The Southeast Asia Response Guide 2021 open on a tablet",
  },

  cardImage: "/covers/south-east-asia-response-guide-card.webp",
  cardPortrait: "/covers/south-east-asia-response-guide-portrait.webp",

  download: { jotformId: "211602133570442" },

  description: [
    "This eBook titled **The Best of Business Strategies In The New Normal** is an outcome of our discussions with business leaders across prominent industries and business functions from the Southeast Asian region.",
    "It captures the best of bounce-back strategies for the emerging industries and business functions in the Southeast Asian region, and will be a go-to guide for most businesses in the region.",
  ],

  /* No chapter band on this microsite; it runs a highlights list instead. */

  highlights: {
    title: "Report highlights",
    items: [
      "Focus on the Last-Mile Delivery",
      "Increase in Ancillary Revenues",
      "Digital-First Approach",
      "The upsurge of Audio Platforms",
      "Rise of Self-service platforms",
      "Redesigning Supply Chain",
      "Remote & Virtual Work Force",
      "AI & Digital transformation",
      "Service Delivery Innovations",
      "Data Driven Marketing",
    ],
  },

  quickReads: {
    title: "Quick reads",
    items: [
      {
        title: "5 Major Business Rebound Strategies",
        href: "/resources/insights/south-east-asia-response-guide/5-major-business-rebound-strategies",
        image:
          "/insights/south-east-asia-response-guide/5-major-business-rebound-strategies.webp",
      },
      {
        title: "Key Takeaways from The Best of Business Strategies",
        href: "/resources/insights/south-east-asia-response-guide/key-takeaways-business-strategies",
        image:
          "/insights/south-east-asia-response-guide/key-takeaways-business-strategies.webp",
      },
      {
        title: "Southeast Asia Response Guide 2021, report launch",
        href: "/resources/events/south-east-asia-response-guide/business-strategy-report-launch",
        image: "/events/business-strategy-report-launch.webp",
      },
    ],
  },

  /* One flat list on the microsite, so a single group and no tab rail. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "Business leaders",
        items: [
          "anil-gautam",
          "ravi-shankar",
          "johnny-widodo",
          "aaron-foo",
          "karunjit-kumar-dhir",
          "walter-de-oude",
        ].map(seaCard),
      },
    ],
  },

  /* The microsite runs these as text quotes beside cut-out speaker
     portraits, so each carries `portrait` (the microsite's own cut-outs,
     not the 16:9 interview thumbnails an earlier pass wrongly used here)
     and the copy is quoted as written. */
  voices: {
    items: [
      {
        portrait: "/voices/south-east-asia-response-guide/anil-gautam.jpg",
        quote:
          "We are innovating by creating newer digital models to enhance interactions and experiences. And we're looking a lot more on the front-end agility and ensuring the back end can support any customization required at the front-end.",
        name: "Anil Gautam",
        role: "Managing Director, DHL eCommerce",
        company: "Malaysia",
      },
      {
        portrait: "/voices/south-east-asia-response-guide/ravi-shankar.jpg",
        quote:
          "The proudest innovation that we did is that we built a system that identifies a non-performing route voluntarily and automatically launches aligned marketing campaigns without any human intervention and manual analysis.",
        name: "Ravi Shankar",
        role: "Chief Growth Officer",
        company: "AirAsia",
      },
      {
        portrait: "/voices/south-east-asia-response-guide/johnny-widodo.jpg",
        quote:
          "When businesses start to plan, the focus should be on incremental innovation, incremental benefit, and incremental improvement on the current existing product, or is basically switching towards a very new product.",
        name: "Johnny Widodo",
        role: "CEO, OLX Group",
        company: "Indonesia",
      },
      {
        portrait: "/voices/south-east-asia-response-guide/aaron-foo.jpg",
        quote:
          "It is about removing things that you do not need; it could be just the middleman or the technology to simplify the business operations. It should have happened before COVID, but nobody focused on it until things happened.",
        name: "Aaron Foo",
        role: "Head of Product Strategy",
        company: "iCar Asia",
      },
      {
        portrait: "/voices/south-east-asia-response-guide/karunjit-kumar-dhir.jpg",
        quote:
          "After the wave of remote or work from anywhere trend, the extension of that trend will be many employers also allowing for BYOD, Bring Your Own Device. And because of this, the whole IT security landscape will evolve.",
        name: "Karunjit Kumar Dhir",
        role: "Co-founder",
        company: "SCIKEY",
      },
      {
        portrait: "/voices/south-east-asia-response-guide/walter-de-oude.jpg",
        quote:
          "Everything about our service is digital and mobile-first. We found that people had more time to pause and sort out their finances. We also found that people were more responsive to interacting with financial services in a digital way.",
        name: "Walter de Oude",
        role: "Founder of Singlife and Deputy Chairman",
        company: "Aviva Singlife",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "Brought to you by",
      name: "Linkedpreneur and beyond99",
      logos: [
        { name: "Linkedpreneur", logo: "/logos/trusted/linkedpreneur.png" },
        { name: "beyond99", logo: "/logos/trusted/beyond99.png" },
      ],
    },
    partnerLabel: "Research partner",
  },
};
