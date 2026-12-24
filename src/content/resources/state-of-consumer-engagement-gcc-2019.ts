import { interviewCard, successStoryCard } from "./cards";
import type { ReportLanding } from "./types";

const gccEngagementCard = (person: string) =>
  interviewCard("state-of-consumer-engagement-gcc-2019", person);

/** Copy transcribed from
    researchnxt.com/microsite/state-of-consumer-engagement-report-gcc-2019/.
    That microsite runs no chapter band and links no articles or interviews, so
    the landing carries `highlights` and `facts` and neither `expect` nor
    `expertInsights`. Its one "Client Testimonial" band is the WebEngage story,
    carried here as the single voice card it is and as the one quick read, and
    published in full under Success stories. */
export const stateOfConsumerEngagementGcc2019: ReportLanding = {
  slug: "state-of-consumer-engagement-gcc-2019",
  published: "2019-09-30",
  metaTitle: "State of Consumer Engagement, GCC 2019",
  metaDescription:
    "A three-dimensional report on B2C consumer engagement in the GCC region: the channels consumers prefer, the content they want, and the challenges marketers name.",

  hero: {
    title: "State of Consumer Engagement, GCC 2019",
    lede: "A three-dimensional report on B2C consumer engagement in the GCC region",
    cover: "/covers/state-of-consumer-engagement-gcc-2019-hero.webp",
    coverAlt:
      "Cover of the State of Consumer Engagement, GCC 2019 report, in print and on a tablet",
  },

  cardImage: "/covers/state-of-consumer-engagement-gcc-2019-card.png",
  cardPortrait: "/covers/state-of-consumer-engagement-gcc-2019-portrait.webp",

  download: { jotformId: "92538569205465" },

  description: [
    "New-age consumers are evolving from being informed and aware buyers to being designers and creators of their user journeys. This massive shift is underway owing to consumers' access to sophisticated digital technologies and on-demand data on products, services, brands, markets, and trends, for both the present and the predicted future.",
    "Brands, which until now have controlled engagements and experiences based on consumer behaviours, must acknowledge the changing buying landscape and **incorporate innovative marketing technologies to deliver on the evolving customer expectations**.",
  ],

  highlights: {
    title: "Report highlights",
    items: [
      "83% of consumers in the GCC region choose email as their preferred channel for brand engagement",
      "83% of consumers in the GCC region use their mobile phones to consume content",
      "53% of consumers in the GCC region love to receive informational content",
      "43% of consumers engage most with brand communication on their mobile phones during late evening",
      "55% of marketers in the GCC region say that scattered user engagement strategies and the lack of technology are the top challenges for driving effective consumer engagement",
    ],
  },

  facts: [
    { label: "Research focus", value: "B2C" },
    { label: "Technology", value: "Digital consumer engagement" },
    { label: "Geography", value: "GCC" },
    { label: "Timeframe of research", value: "August 2019 to September 2019" },
  ],

  /* No articles were published from this programme, so the landing runs no
     quick reads rail. The source page links no interviews either, but the
     sponsor's own interview belongs to this programme and is published under
     it, so it gets a band. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "The sponsor's view",
        items: ["avlesh-singh"].map(gccEngagementCard),
      },
    ],
  },

  /* The microsite's "Client Testimonial", carried as the one voice card it is:
     the quote is baked into the artwork, so it is quoted here too. */
  voices: {
    items: [
      {
        image:
          "/success-stories/state-of-consumer-engagement-gcc-2019/webengage.webp",
        quote:
          "We want marketers in the GCC region to refer to this study as a benchmark report for measuring and creating consumer engagement strategies.",
        name: "Avlesh Singh",
        role: "Co-founder and CEO",
        company: "WebEngage",
      },
    ],
  },

  spotlights: [
    {
      title: "Client success story",
      description:
        "WebEngage commissioned this study to understand consumer engagement across the GCC region. The full case study covers what the research delivered.",
      linkLabel: "Read the story",
      card: successStoryCard(
        "state-of-consumer-engagement-gcc-2019",
        "webengage",
        "/success-stories/state-of-consumer-engagement-gcc-2019/webengage-card.webp",
      ),
    },
  ],

  credits: {
    sponsor: {
      label: "In association with",
      name: "WebEngage",
      logo: "/logos/trusted/webengage.png",
    },
    partnerLabel: "Research partner",
  },
};
