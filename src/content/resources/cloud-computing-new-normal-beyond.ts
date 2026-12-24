import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const cloudCard = (person: string) =>
  interviewCard("cloud-computing-new-normal-beyond", person);

/** Copy from researchnxt.com/microsite/cloud-computing-trends-in-india-2021/.
    That 2021 microsite bakes its body copy into images, so the description and
    the three chapter cards were supplied by the user rather than scraped, and
    it carries no Jotform: the landing uses the project's 2021 report form. */
export const cloudComputingNewNormal: ReportLanding = {
  slug: "cloud-computing-new-normal-beyond",
  published: "2021-06-22",
  metaTitle: "Cloud Computing in the New Normal & Beyond",
  metaDescription:
    "India's progressing cloud computing market in 2021: adoption trends by service and deployment type, sector priorities, and the top adoption and management challenges.",

  hero: {
    title: "Cloud Computing in the New Normal & Beyond",
    lede: "India Inc's need for cloud computing in 2021 and beyond, a ready reckoner for cloud transformation custodians",
    cover: "/covers/cloud-computing-new-normal-beyond-hero.webp",
    coverAlt: "Cover of the Cloud Computing in the New Normal & Beyond report",
  },

  cardImage: "/covers/cloud-computing-new-normal-beyond-card.webp",
  cardPortrait: "/covers/cloud-computing-new-normal-beyond-portrait.webp",

  download: { jotformId: "211600107593446" },

  description: [
    "As we are inching into the industry 4.0 revolution, it's hard to imagine businesses without Cloud Computing. On top of that, these uncertain times have certainly exposed the edge that cloud-enabled business had over the rest.",
    "Is your organisation also creating strategies and best practices to migrate applications to the cloud seamlessly? If so, in this report, you will find answers, peer insights and circumstances that led to the spike in cloud adoptions in India in 2021 and explore the accountable business value it delivers.",
  ],

  /* No chapter band: this microsite has none, and the report makes no such
     claim anywhere we can source. */

  offer: {
    label: "Exclusive offer from",
    logo: {
      /* The white variant: this mark sits on the accent feature tile. The
         red variant stays in `logos/trusted/motherson-mind.svg` for the
         credits band. */
      src: "/logos/trusted/motherson-mind-white.svg",
      alt: "MothersonSumi INfotech & Designs Ltd. (MIND)",
    },
    items: [
      {
        icon: "consulting",
        text: "Free Consulting on Resource Optimization",
      },
      {
        icon: "assessment",
        text: "Complimentary Cloud Framework Assessment for your Organization",
      },
      {
        icon: "waiver",
        text: "One-Month Billing Waiver for all New Workloads on AWS Cloud",
      },
    ],
  },

  quickReads: {
    title: "Quick reads",
    items: [
      {
        title: "Top 5 Cloud Computing Trends that India Needs to Know",
        href: "/resources/insights/cloud-computing-new-normal-beyond/top-5-cloud-computing-trends",
        image:
          "/insights/cloud-computing-new-normal-beyond/top-5-cloud-computing-trends.jpg",
      },
      {
        title: "Top 5 Cloud Adoption Trends in 2021",
        href: "/resources/insights/cloud-computing-new-normal-beyond/top-5-cloud-adoption-trends",
        image:
          "/insights/cloud-computing-new-normal-beyond/top-5-cloud-adoption-trends.jpg",
      },
      {
        title:
          "The New Normal Accelerates India Inc.'s Need for Cloud Computing in 2021 and Beyond",
        href: "/resources/insights/cloud-computing-new-normal-beyond/the-new-normal-cloud-computing",
        image:
          "/insights/cloud-computing-new-normal-beyond/the-new-normal-cloud-computing.webp",
      },
    ],
  },

  /* One flat list on the microsite, so a single group and no tab rail. */
  expertInsights: {
    title: "Invaluable peer insights",
    groups: [
      {
        stage: "Cloud leaders",
        items: ["devang-mehta", "abhrajit-de", "arup-choudhury"].map(cloudCard),
      },
    ],
  },

  /* This microsite runs no quote cards, so no voices band. */

  credits: {
    sponsor: {
      label: "Research sponsor",
      name: "MothersonSumi INfotech & Designs Ltd. (MIND)",
      logo: "/logos/trusted/motherson-mind.svg",
    },
    partnerLabel: "Research partner",
  },
};
