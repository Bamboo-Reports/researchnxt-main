import { eventCard, interviewCard, successStoryCard } from "./cards";
import type { ReportLanding } from "./types";

const aiCard = (person: string) =>
  interviewCard("ai-led-personalization", person);

/** Copy transcribed from
    researchnxt.com/microsite/ai-led-personalization-2020/. The richest of the
    2020-21 microsites: a "Journey" figure strip, six core insights, the
    interviews grouped by industry segment, a client testimonial and a launch
    event. It carries no Jotform, so the landing uses the project's 2020 form.
    Kalpit Jain's interview is published but absent from this microsite, so it
    is absent from the groups here too. */
export const aiLedPersonalization: ReportLanding = {
  slug: "ai-led-personalization",
  published: "2020-09-30",
  metaTitle: "AI Led Personalization: Strategy and Trends, India 2020",
  metaDescription:
    "AI powered business strategies of B2C brands in India: interviews with marketing leaders across BFSI, OTT, e-commerce and D2C, and digital-first businesses.",

  hero: {
    title: "AI Led Personalization: Strategy and Trends, India 2020",
    lede: "A journey through the pandemic, and into the new normal",
    cover: "/covers/ai-led-personalization-hero.webp",
    coverAlt:
      "The AI Led Personalization Strategy and Trends Report, India 2020 on a tablet",
  },

  cardImage: "/covers/ai-led-personalization-card.webp",
  cardPortrait: "/covers/ai-led-personalization-portrait.webp",

  download: { jotformId: "200151888635458" },

  description: [
    "**AI Led Personalization: Strategy and Trends, India 2020**, produced by Research NXT in association with Netcore, is based on interviews and discussions with marketing leaders from B2C businesses across India.",
    "The report is focused on four industry segments, BFSI, OTT, e-commerce and D2C, and digital-first businesses, and also includes perspectives from industry experts in the AI, ML, and marketing technology space. The insight and information this report provides were painstakingly acquired through exclusive interviews with marketing leaders in India in these industries.",
  ],

  /* The microsite's "Journey" strip, as measured figures. */
  figures: {
    title: "The journey",
    items: [
      { value: "180", label: "Days of research" },
      { value: "4", label: "Thought leader insights" },
      { value: "18", label: "Marketing leader interviews" },
      { value: "300+", label: "Attendees in the report launch" },
    ],
  },

  highlights: {
    title: "Core insights",
    items: [
      "Personalization with AI is the biggest competitive advantage",
      "Data is the currency of Marketing",
      "Marketing is now a true tech-powered discipline",
      "Success of AI implementation will determine business success",
      "Technology cannot alone create consumer empathy but marketers can",
      "Customer Engagement is the significant driver of growth",
    ],
  },

  /* No quick reads: this programme published no articles. The launch event
     it used to point at here is now the spotlight below, which carries the
     microsite's own copy rather than repeating the event's title. */

  /* Grouped by industry segment, which is how the microsite tabs them. */
  expertInsights: {
    title: "A landmark culmination of insights in marketing",
    groups: [
      {
        stage: "Thought Leaders",
        items: ["lloyd-mathias", "scott-brinker", "david-raab"].map(aiCard),
      },
      {
        stage: "OTT Industry",
        items: [
          "rahul-mishra",
          "divya-dixit",
          "abhishek-joshi",
          "shwetha-iyer",
        ].map(aiCard),
      },
      {
        stage: "E-Commerce & Direct to Consumer",
        items: [
          "akshay-matkar",
          "ayush-agarwal",
          "banwari-lal-sharma",
          "avnish-anand",
          "ritesh-ghosal",
          "meera-iyer",
        ].map(aiCard),
      },
      {
        stage: "Digital-First Business",
        items: ["rohit-srivastav", "sanjay-gupta", "ritesh-bhatnagar"].map(
          aiCard,
        ),
      },
      {
        stage: "Banking & Financials",
        items: [
          "tv-naarayan",
          "ravi-santhanam",
          "iti-mehrotra",
          "sweta-aggarwall",
        ].map(aiCard),
      },
    ],
  },

  /* The microsite's "Client Testimonial", carried as the one voice card it
     is: the quote is baked into the artwork, so it is quoted here too. */
  spotlights: [
    {
      /* Heading and both sentences verbatim from the microsite. */
      title: "Check out the Launch Event",
      description:
        "Netcore and Research NXT culminated their 6 month journey to build the market knowledge in AI in Marketing, and speaking to 10+ marketing leaders in the industry with a virtual event. Watch this amazing interaction for in-depth insight in the field of Personalization in Marketing.",
      linkLabel: "See the event",
      card: eventCard("ai-led-personalization", "ai-led-ebook-launch"),
      /* Above the interviews, where the microsite runs it. */
      beforeInterviews: true,
    },
    {
      title: "Client success story",
      /* No description: the testimonial artwork below carries the quote and
         the attribution, so a written sentence said it twice. */
      linkLabel: "Read the story",
      /* The microsite's own testimonial card artwork (Rohit Shrivastav's
         quote, supplied by the user) rather than the story record's cover,
         shown in the left column with the CTA beneath it. */
      card: successStoryCard(
        "ai-led-personalization",
        "netcore",
        "/success-stories/ai-led-personalization/netcore-card.webp",
      ),
      /* The microsite sets its facts to the right of the client
         testimonial, verbatim on user direction: labels, values, pipes,
         capitals and the en dash as the source writes them. */
      facts: [
        {
          label: "Research focus",
          value: "AI Powered Business Strategies of B2C Brands",
        },
        {
          label: "Engagement",
          value: "Interviews | Virtual Event | Social Media Promotion",
        },
        { label: "Geography", value: "India" },
        {
          label: "Timeframe of research",
          value: "April 2020 – Sept 2020",
        },
      ],
    },
  ],

  credits: {
    sponsor: {
      label: "In association with",
      name: "Netcore",
      /* The official mark from netcore.ai, supplied by the user. */
      logo: "/logos/trusted/netcore-lockup.png",
    },
    partnerLabel: "Research partner",
  },
};
