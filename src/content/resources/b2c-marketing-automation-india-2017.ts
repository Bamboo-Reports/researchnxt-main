import { eventCard, interviewCard, successStoryCard } from "./cards";
import type { ReportLanding } from "./types";

const b2cMasCard = (person: string) =>
  interviewCard("b2c-marketing-automation-india-2017", person);

/** Copy transcribed from
    researchnxt.com/research-report/b2c-marketing-automation-report-india-2017/.
    The 2017 microsite runs no highlights list and no chapter band: it opens
    with the report's aim, states the research focus, then runs the eighteen
    interviews, the launch webinar and the Netcore testimonial. So this landing
    carries `description`, `facts`, `expertInsights`, `spotlight` and `voices`,
    and neither `highlights` nor `expect` nor `quickReads`. */
export const b2cMarketingAutomationIndia2017: ReportLanding = {
  slug: "b2c-marketing-automation-india-2017",
  published: "2017-09-07",
  metaTitle: "B2C Marketing Automation Report: India, 2017",
  metaDescription:
    "All you need to know about marketing automation solutions in India: adoption in B2C organisations, the most commonly used features, drivers and restraints, pricing models, ROI measurement and challenges.",

  hero: {
    title: "B2C Marketing Automation Report: India, 2017",
    lede: "All you need to know about marketing automation solutions",
    cover: "/covers/b2c-marketing-automation-india-2017-hero.webp",
    coverAlt:
      "Cover of the B2C Marketing Automation Report: India, 2017, in print and on a tablet",
  },

  cardImage: "/covers/b2c-marketing-automation-india-2017-card.png",
  cardPortrait: "/covers/b2c-marketing-automation-india-2017-portrait.webp",

  download: { jotformId: "81703707306453" },

  description: [
    "A report that tracked the implementation and adoption of B2C marketing automation in India.",
    "This report aims to understand the adoption of marketing automation solutions in Indian B2C organisations and identify the most commonly used features, drivers and restraints. It shares insights on pricing models, ROI measurement and the challenges of implementing MAS, and helps B2C marketers make the right decision while evaluating and implementing MAS in their organisations.",
    "**More than 150 marketing professionals** of leading B2C brands from India took part in the survey, giving us a rich pool of data. The survey was conducted across the country, focused on seven industry segments: BFSI, telecom, travel, ecommerce, pharma, auto, and FMCG and consumer electronics. We also got the opportunity to speak with CMOs and experts from leading brands across India and get their perspective on the topic.",
  ],

  facts: [
    { label: "Research focus", value: "B2C marketing automation" },
    {
      label: "Engagement",
      value: "Interviews, virtual event, social media promotion",
    },
    { label: "Geography", value: "India" },
    { label: "Timeframe of research", value: "February 2017 to May 2017" },
  ],

  /* One flat list on the source page, so a single group and no tab rail. The
     order is the source page's: newest interview first. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "Insights and best practices on B2C marketing automation",
        items: [
          "kalpit-jain",
          "prasad-pimple",
          "harkirat-singh",
          "anil-menghani",
          "molly-kapoor",
          "binu-george",
          "abhishek-gupta",
          "amit-shah",
          "sachin-sharma",
          "veerchand-bothra",
          "meera-iyer",
          "deepak-malhotra",
          "karun-thareja",
          "pradeep-dwivedi",
          "kamini-rupani",
          "varun-kaushik",
          "karthik-anantharaman",
          "pratik-mazumder",
        ].map(b2cMasCard),
      },
    ],
  },

  spotlights: [
    {
      title: "Check out the launch event",
      description:
        "The report was launched in a 45 minute panel webinar in association with Netcore, on how marketing automation has evolved in India, what preparation implementing it takes, and how AI in marketing is impacting businesses.",
      linkLabel: "See the event",
      card: eventCard(
        "b2c-marketing-automation-india-2017",
        "report-launch-webinar",
      ),
    },
    {
      title: "Client success story",
      description:
        "Netcore commissioned this research to supplement the launch of their Smartech suite. The full case study covers what the research delivered.",
      linkLabel: "Read the story",
      card: successStoryCard("b2c-marketing-automation-india-2017", "netcore"),
    },
  ],

  /* The microsite's "Client Testimonial", carried as the one voice card it is:
     the quote is baked into the artwork, so it is quoted here too. */
  voices: {
    items: [
      {
        image: "/success-stories/b2c-marketing-automation-india-2017/netcore.webp",
        quote:
          "Research NXT is our partner of choice for prospect databases, as the team understands our requirements and enables our campaigns with an accurate database with maximum coverage in our target accounts.",
        name: "Kalpit Jain",
        role: "Chief Executive Officer",
        company: "Netcore Solutions",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "Report sponsor",
      name: "Netcore",
      logo: "/logos/trusted/netcore-lockup.png",
    },
    partnerLabel: "Research partner",
  },
};
