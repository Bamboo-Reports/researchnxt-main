import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const acmCard = (person: string) =>
  interviewCard("automation-campaign-management", person);

/** Copy transcribed from
    researchnxt.com/microsite/automation-campaign-management-for-functional-experts/ */
export const automationCampaignManagement: ReportLanding = {
  slug: "automation-campaign-management",
  published: "2024-12-07",
  metaTitle: "Automation & Campaign Management Handbook for Functional Experts",
  metaDescription:
    "Explore current campaign management nuances and opportunities tailored to Indian market dynamics, from 150+ survey responses and 20 expert interviews.",

  hero: {
    title: "Automation & Campaign Management Handbook for Functional Experts",
    lede: "Explore current campaign management nuances and opportunities tailored to Indian market dynamics",
    cover: "/covers/automation-campaign-management-hero.webp",
    coverAlt:
      "Cover of the Automation and Campaign Management Handbook for Functional Experts",
  },

  /* Generated in the site's own system (deep band, tick device, DM Sans,
     the cover mock): the WordPress-era promo tile with its baked-in
     "Download Now" button is retired. */
  cardImage: "/covers/automation-campaign-management-card.webp",
  /* The report's own vertical cover, supplied by the user (5880x8334 source,
     served at 1190 wide). */
  cardPortrait: "/covers/automation-campaign-management-portrait.webp",

  download: { jotformId: "243521499246462" },

  description: [
    "The **Automation and Campaign Management Handbook for Functional Experts** is a comprehensive guide designed to empower businesses to streamline their marketing campaigns.",
    "Created for the Indian market, this handbook is based on insights from **150+ survey responses** and **20 expert interviews**. Sponsored by Zoho Campaigns & Marketing Automation and enriched with secondary research, it offers actionable strategies and real-world use cases to overcome marketing challenges like fragmented data, multi-channel execution, and ROI optimisation.",
  ],

  expect: {
    title: "What to expect from the report",
    sections: [
      /* Hard-wrapped to three lines apiece, matching the other landing. */
      {
        name: "Solutions",
        description:
          "Explore functional challenges\nin multi-channel campaign management",
        image: "/report-sections/acm-solutions.png",
      },
      {
        name: "Performance",
        description:
          "Justify your budget through critical\nperformance metrics analysis",
        image: "/report-sections/acm-performance.png",
      },
      {
        name: "Guidelines",
        description:
          "Learn industry-specific marketing\ncampaign management best practices",
        image: "/report-sections/acm-guidelines.png",
      },
    ],
  },

  /* The microsite lists three quick reads. On user direction the third,
     "Campaign Management and Automation in 2024", is dropped as a duplicate
     of Naresh Kumar's published interview; the roundtable write-up links to
     its event page. */
  quickReads: {
    title: "Quick reads for campaign management",
    items: [
      {
        title:
          "Automate, Target, Win in 2024: How Marketing Automation Supercharges Your Campaigns",
        href: "/resources/insights/automation-campaign-management/automate-target-win-in-2024",
        image:
          "/insights/automation-campaign-management/automate-target-win-in-2024.webp",
      },
      {
        title:
          "Redefining Marketing Excellence: Highlights from the Marketing Automation Roundtable",
        href: "/resources/events/automation-campaign-management/marketing-automation-roundtable",
        image:
          "/quick-reads/automation-campaign-management/marketing-automation-roundtable.webp",
      },
    ],
  },

  /* Grouped by theme rather than by maturity stage, which is how this
     microsite tabs them. An interview appears under every theme it covers, so
     the same card shows up in more than one group. */
  expertInsights: {
    title: "Insights shared by functional leaders",
    groups: [
      {
        stage: "Personalisation and Customer Engagement",
        items: [
          "jyoti-khichar",
          "abhishek-fodikar",
          "prasad-pimple",
          "vipasha-sinha",
          "anand-mohan",
          "ojas-kulkarni",
          "sunil-barsaiyan",
          "megha-agarwal",
          "rahul-poojari",
          "vinod-dangi",
        ].map(acmCard),
      },
      {
        stage: "Marketing Automation and CRM",
        items: [
          "prasad-pimple",
          "rohit-ladsaria",
          "ridhi-malhotra",
          "vipasha-sinha",
          "varun-kaushik",
          "anand-mohan",
          "rohit-srivastav",
          "praveen-kumar",
          "amitesh-baranwal",
          "naresh-kumar",
        ].map(acmCard),
      },
      {
        stage: "Data-Driven Marketing and Analytics",
        items: [
          "prasad-pimple",
          "ridhi-malhotra",
          "ojas-kulkarni",
          "rohit-srivastav",
          "sunil-barsaiyan",
          "amitesh-baranwal",
        ].map(acmCard),
      },
      {
        stage: "Content Strategy and Campaign Management",
        items: [
          "abhishek-fodikar",
          "ridhi-malhotra",
          "vipasha-sinha",
          "ojas-kulkarni",
          "lijo-mathew",
          "anju-singh",
        ].map(acmCard),
      },
    ],
  },

  voices: {
    items: [
      {
        image: "/voices/automation-campaign-management/rohit-srivastav.webp",
        quote:
          "It would be highly valuable to include insights into how AI is impacting or enhancing specific aspects of our roles.",
        name: "Rohit Srivastav",
        role: "Head of Marketing",
        company: "FleetPanda",
      },
      {
        image: "/voices/automation-campaign-management/abhishek-fodikar.webp",
        quote:
          "I think this report should give simple tips on mixing creativity with data, improving campaigns, and making sure you reach the right audience at the right time.",
        name: "Abhishek Fodikar",
        role: "Marketing Specialist",
        company: "Research NXT",
      },
      {
        image: "/voices/automation-campaign-management/rohit-ladsaria.webp",
        quote:
          "For the reader, a step by step guide to building a list, integrating it with CRM, their initial campaigns and their next steps of campaigning can be made so they start off small and then gradually pick up pace.",
        name: "Rohit Ladsaria",
        role: "Senior Manager",
        company: "ACS Infotech",
      },
      {
        image: "/voices/automation-campaign-management/vipasha-sinha.webp",
        quote:
          "Insights into emerging trends, tested tactics, and real-world case studies would be incredibly valuable for readers seeking to refine their marketing strategies and drive results.",
        name: "Vipasha Sinha",
        role: "Lead Product Marketer",
        company: "Zoho",
      },
      {
        image: "/voices/automation-campaign-management/vinod-dangi.webp",
        quote:
          "Before introducing any tool, leaders should have a clear corrective plan in place, including being ready for potential challenges with contingency plans.",
        name: "Vinod Dangi",
        role: "Head, Digital Marketing",
        company: "Sobha Ltd",
      },
      {
        image: "/voices/automation-campaign-management/varun-kaushik.webp",
        quote:
          "I believe one of the most critical factors in marketing automation is knowing precisely what to automate and how to market it effectively. Success requires clear objectives and a deep understanding of your own business needs.",
        name: "Varun Kaushik",
        role: "Executive Vice President & Head of Marketing",
        company: "PolicyBoss",
      },
      {
        image: "/voices/automation-campaign-management/sunil-barsaiyan.webp",
        quote:
          "Having access to best practices and campaign-level insights will undoubtedly enhance our ability to optimise day-to-day operations.",
        name: "Sunil Barsaiyan",
        role: "Associate Director, Digital Marketing",
        company: "Amity University",
      },
      {
        image: "/voices/automation-campaign-management/ridhi-malhotra.webp",
        quote:
          "I'm always curious to learn what's working for other organisations. I'd love to explore insights into how various organisations are generating leads and driving demand in their own ways.",
        name: "Ridhi Malhotra",
        role: "Senior Manager, Demand Generation",
        company: "HackerRank",
      },
      {
        image: "/voices/automation-campaign-management/rahul-poojari.webp",
        quote:
          "Including case studies in the report would be incredibly useful. They provide readers with real-world examples and practical insights.",
        name: "Rahul Poojari",
        role: "Senior Digital Marketing Manager",
        company: "Tata AIG",
      },
      {
        image: "/voices/automation-campaign-management/praveen-kumar.webp",
        quote:
          "It's important to go beyond just sharing information and focus on how that information can be practically applied to solve real challenges.",
        name: "Praveen Kumar",
        role: "Senior Manager, Marketing & Digital Strategies",
        company: "IILM",
      },
      {
        image: "/voices/automation-campaign-management/prasad-pimple.webp",
        quote:
          "I'm keen to understand the experiments and strategies currently used across different industries, especially those that have proven successful over time.",
        name: "Prasad Pimple",
        role: "Executive Vice President",
        company: "Kotak Life",
      },
      {
        image: "/voices/automation-campaign-management/ojas-kulkarni.webp",
        quote:
          "The key expectation I have from reports like these is that they provide insights into real-world applications, particularly in the B2B space where I've been working for over two decades.",
        name: "Ojas Kulkarni",
        role: "Global Chief Marketing Officer",
        company: "Cedar Consulting",
      },
      {
        image: "/voices/automation-campaign-management/megha-agarwal.webp",
        quote:
          "The most valuable insights for readers will be how personalised marketing strategies driven by customer data have helped us to increase engagement and conversion rates.",
        name: "Megha Agarwal",
        role: "Marketing Manager",
        company: "ShopClues",
      },
      {
        image: "/voices/automation-campaign-management/lijo-mathew.webp",
        quote:
          "My expectations from the report are to gain insights into various perspectives from marketers, including new methods and emerging trends.",
        name: "Lijo Mathew",
        role: "Deputy Manager, Online Campaign (BPD)",
        company: "The Indian Express",
      },
      {
        image: "/voices/automation-campaign-management/jyoti-khichar.webp",
        quote:
          "Readers will find value in being able to apply the findings directly to their strategies, projects, or decision-making processes.",
        name: "Jyoti Khichar",
        role: "Digital Marketing Manager",
        company: "CK Birla Healthcare Pvt. Ltd.",
      },
      {
        image: "/voices/automation-campaign-management/anju-singh.webp",
        quote:
          "True digital marketing is much more than just using tools, it's about understanding strategy and effectively connecting with audiences.",
        name: "Anju Singh",
        role: "Deputy Manager, Digital & Social Media Marketing",
        company: "Ashoka University",
      },
      {
        image: "/voices/automation-campaign-management/anand-mohan.webp",
        quote:
          "It's always helpful to organise such events and seminars where people from the same or different industries can participate to gain experience about any challenges whose solutions have already been found by someone else.",
        name: "Anand Mohan",
        role: "Marketing Manager",
        company: "Laxmi India Finance Private Limited",
      },
      {
        image: "/voices/automation-campaign-management/amitesh-baranwal.webp",
        quote:
          "I would like to see a deep dive into the latest trends in digital marketing, particularly around AI and machine learning's role in automation and personalisation.",
        name: "Amitesh Baranwal",
        role: "Digital Marketing Manager",
        company: "SK Finance",
      },
    ],
  },

  credits: {
    sponsor: {
      label: "Research sponsor",
      name: "Zoho",
      logos: [
        {
          name: "Zoho Campaigns",
          logo: "https://www.zohowebstatic.com/sites/zweb/images/productlogos/campaigns.svg",
        },
        {
          name: "Zoho Marketing Automation",
          logo: "https://www.zohowebstatic.com/sites/zweb/images/productlogos/marketingautomation.svg",
        },
      ],
    },
    partnerLabel: "Research partner",
  },
};
