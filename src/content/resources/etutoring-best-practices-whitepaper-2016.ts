import { interviewCard } from "./cards";
import type { ReportLanding } from "./types";

const etutoringCard = (person: string) =>
  interviewCard("etutoring-best-practices-whitepaper-2016", person);

/** Copy transcribed from
    researchnxt.com/research-report/etutoring-best-practices-whitepaper-2016/.
    The oldest report migrated. The source page is a description, an empty
    "Table of Contents" band and the download form, and links nothing. The
    cover artwork reads "Sponsored By: eSolve", but the page runs no credit
    band, so none is invented here. */
export const etutoringBestPracticesWhitepaper2016: ReportLanding = {
  slug: "etutoring-best-practices-whitepaper-2016",
  published: "2016-03-01",
  metaTitle: "eTutoring Best Practices Whitepaper 2016",
  metaDescription:
    "One of the fastest growing eLearning industries, yet shrinking in company count. Industry best practices, challenges, and how e-tutoring leaders have grown their business with innovative solutions.",

  hero: {
    title: "eTutoring Best Practices Whitepaper 2016",
    lede: "Best practices, challenges and growth in the e-tutoring industry",
    cover: "/covers/etutoring-best-practices-whitepaper-2016-hero.webp",
    coverAlt:
      "Cover of the E-Tutoring Best Practices Whitepaper on a tablet",
  },

  cardImage: "/covers/etutoring-best-practices-whitepaper-2016-card.png",
  cardPortrait: "/covers/etutoring-best-practices-whitepaper-2016-portrait.webp",

  download: { jotformId: "81703041906450" },

  description: [
    "One of the fastest growing eLearning industries, yet shrinking in terms of the number of companies. **The number of e-tutoring companies has gone down from 450 plus companies in 2010 to less than 250 companies in 2015.**",
    "CEOs, COOs, strategy and business leaders from leading e-tutoring companies have participated and shared their perspective with us.",
    "The E-Tutoring Best Practices Whitepaper 2016 covers industry best practices and challenges, and more importantly insights on how industry leaders have been able to manage and grow their business with innovative solutions.",
  ],

  /* The source page links no interviews, but one from this programme is
     published under it, so it gets a band. */
  expertInsights: {
    title: "Experts view",
    groups: [
      {
        stage: "Industry view",
        items: ["tanmay-chandresa"].map(etutoringCard),
      },
    ],
  },
};
