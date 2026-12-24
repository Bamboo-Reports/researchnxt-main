/**
 * Report landing content types.
 *
 * Kept apart from `index.ts` so each report module can import the type without
 * importing the registry that imports it back, the same arrangement the
 * events, experts-view and insights libraries use.
 */

export type ReportCardItem = {
  title: string;
  /** Optional; card renders without a link until the article page exists. */
  href?: string;
  external?: boolean;
  /** Optional plate under /public; falls back to the placeholder. */
  image?: string;
};

export type ReportLanding = {
  slug: string;
  /**
   * When the report was published, ISO `YYYY-MM-DD`. Used to order the
   * "Latest reports" band on the home page, so that band stays correct as
   * programmes are added rather than being hand-maintained.
   */
  published: string;
  metaTitle: string;
  metaDescription: string;

  hero: {
    title: string;
    lede: string;
    /** Path under /public. */
    cover: string;
    coverAlt: string;
  };

  /**
   * Wide banner for the report's card in the /resources/reports-whitepapers
   * library, under /public. The hero `cover` is the upright book mockup and
   * crops badly to a card plate, so the library carries its own artwork.
   */
  cardImage: string;

  /**
   * Portrait cover for the reports library's book-shelf grid, the report's
   * own vertical cover at full bleed (A4, 210:297). Until a report has one
   * the library shows its landscape `cardImage` letterboxed on a muted
   * plate, so supplying this file per report is the whole rollout.
   */
  cardPortrait?: string;

  /** The hero download form, configured in `content/download-forms`. */
  download: { jotformId: string };

  /** Body paragraphs; `**` marks bold emphasis. */
  description: string[];

  /**
   * The report's chapters, in reading order. Optional: the 2021 cloud
   * microsite runs no chapter band at all, and inventing one would put copy
   * on the page that the report never claimed.
   */
  expect?: {
    title: string;
    sections: {
      name: string;
      /** A `\n` is a hard line break; the card renders it as written. */
      description: string;
      /** Chapter illustration under /public. */
      image?: string;
    }[];
  };

  /**
   * Measured figures about the research itself, as the 2020 AI microsite runs
   * under "The Journey". Rendered through the site's stat tiles.
   */
  figures?: { title: string; items: { value: string; label: string }[] };

  /**
   * Headline findings, as the 2021 Southeast Asia microsite lists them under
   * "Reports Highlights": short labels, no descriptions, so they render as a
   * dense tick list rather than as cards pretending to be chapters.
   */
  highlights?: { title: string; items: string[] };

  /**
   * A sponsor's offer to readers, as the 2021 cloud microsite carries under
   * "*Exclusive offer from". The items are the sponsor's promises, so they
   * are quoted from the source and never paraphrased. The band renders as
   * the site's bento strip with the sponsor on the accent feature tile, so
   * `logo` is the mark's white variant.
   */
  offer?: {
    label: string;
    logo?: { src: string; alt: string };
    items: {
      /** Names one of the band's drawn line icons. */
      icon: "consulting" | "assessment" | "waiver";
      text: string;
    }[];
  };

  /**
   * The programme's own facts, as the 2019 GCC microsite lists them beside the
   * highlights: research focus, technology, geography, timeframe. Rendered as
   * a definition list, the same device the event pages use.
   */
  facts?: { label: string; value: string }[];

  /**
   * Optional: a programme with no published articles runs no rail rather than
   * an empty one.
   */
  quickReads?: { title: string; items: ReportCardItem[] };

  /**
   * Expert interviews grouped by AI maturity stage, in stage order. Optional
   * for the same reason as `quickReads`: not every programme ran interviews.
   */
  expertInsights?: {
    title: string;
    groups: { stage: string; items: ReportCardItem[] }[];
  };

  /**
   * The things the source landing points at in bands of their own: a launch
   * event, a client success story. Each card's title, artwork and URL are
   * resolved from the relevant registry by `eventCard` or `successStoryCard`,
   * so the piece stays described in exactly one place; only the landing's own
   * sentence about it lives here. A list, because the 2017 microsite points at
   * both its webinar and its case study.
   */
  spotlights?: {
    title: string;
    /**
     * Optional: where the artwork already carries the story, a written
     * sentence about it only says the same thing twice.
     */
    description?: string;
    linkLabel: string;
    card: ReportCardItem;
    /**
     * Programme facts sitting beside the spotlight copy instead of the
     * card's image, the way the AI-led microsite sets its facts to the
     * right of the client testimonial. The card still supplies the link.
     */
    facts?: { label: string; value: string }[];
    /**
     * Render the band above the interviews rather than after them, where
     * the source microsite puts it. Default is after, which is where the
     * closing pointers belong.
     */
    beforeInterviews?: boolean;
  }[];

  /**
   * Quote cards from the research participants. The source artwork bakes the
   * quote and the attribution into the image, so both are carried here as
   * text too: they compose the alt text, which is the only way a reader who
   * cannot see the card gets the quote at all.
   */
  voices?: {
    items: {
      /**
       * Path under /public, where the source bakes the quote into card
       * artwork. Omitted where the source runs plain text testimonials, and
       * the carousel then sets the quote as text instead.
       */
      image?: string;
      /**
       * Cut-out speaker portrait accompanying a text testimonial, shown on
       * the plate disc beside the quote. Only read when `image` is absent.
       */
      portrait?: string;
      quote: string;
      name: string;
      role: string;
      /** Omitted where the card names no company. */
      company?: string;
    }[];
  };

  /** Credit band above the closing CTA. */
  credits?: {
    sponsor: {
      label: string;
      name: string;
      logo?: string;
      logos?: { name: string; logo: string }[];
    };
    partnerLabel: string;
  };
};
