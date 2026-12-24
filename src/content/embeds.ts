/** Copy for third-party embeds, which load only once a visitor asks for them. */
export const embeds = {
  linkedIn: {
    cta: "Show the LinkedIn post",
    note: "This loads content from LinkedIn, which may set its own cookies.",
  },
  slideShare: {
    cta: "Show the presentation",
    note: "This loads content from SlideShare, which may set its own cookies.",
  },
} as const;
