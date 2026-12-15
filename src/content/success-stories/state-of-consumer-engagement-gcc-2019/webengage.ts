import type { SuccessStory } from "../types";

export const webengage: SuccessStory = {
  slug: "webengage",
  project: "state-of-consumer-engagement-gcc-2019",

  metaTitle: "WebEngage, thought leadership content for the GCC region",
  metaDescription:
    "How Research NXT built the State of Consumer Engagement Report, GCC 2019 for WebEngage: 200+ surveys, six marketing leader interviews and 200+ targeted downloads.",

  client: "WebEngage",
  title: "WebEngage, thought leadership content",
  /* The source page's own headline, kept as written. */
  lede: "Event promotion through contextual noise and market engagement.",
  published: "2019-09-30",
  excerpt:
    "A three-dimensional study of B2C consumer engagement in the GCC region, built for WebEngage from 200+ surveys and six marketing leader interviews.",

  image: "/success-stories/state-of-consumer-engagement-gcc-2019/webengage.webp",
  imageAlt:
    "Avlesh Singh, Co-founder and CEO of WebEngage, on the State of Consumer Engagement Report, GCC 2019",

  logo: "/logos/trusted/webengage.png",

  facts: [
    { label: "Research focus", value: "B2C" },
    { label: "Technology", value: "Digital consumer engagement" },
    { label: "Geography", value: "GCC" },
    { label: "Timeframe of research", value: "August 2019 to September 2019" },
  ],

  deliverables: [
    { value: "200+", label: "Surveys" },
    { value: "6", label: "Marketing leader interviews" },
    { value: "200+", label: "Targeted downloads, and ongoing" },
  ],

  body: [
    "WebEngage is a full-stack marketing automation suite that drives growth for consumer businesses by enabling them to engage users via multiple channels like push, in-app, SMS, on-site notifications, web push, and email. The platform's analytical capabilities also make it possible for businesses to get a 360 degree view of their users, product and campaigns, and to compare the impact of each channel of engagement.",
  ],

  /* The source page carries the two participant quotes below and no words
     from WebEngage itself: the Avlesh Singh sentence that used to lead this
     list is baked into the poster artwork, not page copy, and his name
     appears nowhere on the page. The source runs no recording either, so the
     artwork stays a still. */
  quotes: [
    {
      quote:
        "Analytics tracking is the key to understanding customer behaviour and engagement.",
      name: "Shahin Riaz",
      role: "Lead eCommerce Product Owner",
      company: "eXtra (United Electronics Co.)",
      image:
        "/success-stories/state-of-consumer-engagement-gcc-2019/shahin-riaz.webp",
    },
    {
      quote:
        "Multichannel customer engagement that is frictionless is the way forward for GCC marketers.",
      name: "Devam Saxena",
      role: "Group CRM Lead, eCommerce",
      company: "M. H. Alshaya Co.",
      image:
        "/success-stories/state-of-consumer-engagement-gcc-2019/devam-saxena.webp",
    },
  ],

  document: {
    label: "Download the full case study",
    href: "https://app.hubspot.com/documents/1950449/view/58643128?accessId=804250",
  },
};
