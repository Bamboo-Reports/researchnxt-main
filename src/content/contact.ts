/** Copy transcribed from https://researchnxt.com/contact-us/ */

export const contactPage = {
  eyebrow: "Contact",
  /** For search snippets; the on-page lede says "the form below", which is
      meaningless out of context. */
  metaDescription:
    "Contact Research NXT to scope a research programme, account intelligence or an ABM campaign. We respond within 24 hours on business days.",
  title: "Let's craft a personalised solution for you",
  lede: "Fill in your queries and requirements through the form below, and we will ensure to respond within 24 hours on business days.",
  aside: {
    title: "We are listening",
    body: "Whether you are scoping a research programme, building account intelligence or planning an ABM campaign, tell us where you are and we will point you at the right starting place.",
  },
} as const;

/** The enquiry form. `interests` must match the options on the Jotform. */
export const contactForm = {
  labels: {
    firstName: "First name",
    lastName: "Last name",
    email: "Business email",
    phone: "Phone",
    interest: "Area of interest",
    requirement: "What do you need?",
    files: "Attach an RFP (optional)",
  },
  hints: {
    email: "Please use your work email.",
    files: "PDF, Word, XLS, CSV, text, image or ZIP files, up to 10 MB each.",
  },
  selectPlaceholder: "Please select",
  interests: [
    "Prospect Database",
    "Account Intelligence",
    "Research Based Marketing",
    "GCC Insights",
    "Others",
  ],
  errors: {
    firstName: "Enter your first name.",
    lastName: "Enter your last name.",
    email: "Enter your business email.",
    emailInvalid: "Enter a valid email address.",
    phone: "Enter your phone number.",
    phoneInvalid: "Enter a valid phone number.",
    interest: "Choose an area of interest.",
    requirement: "Tell us briefly what you need.",
    fileType: "One of these files is a type we cannot accept.",
    fileSize: "Each file must be 10 MB or smaller.",
  },
  privacy: "We use these details to respond to your enquiry.",
  submit: "Send enquiry",
  sending: "Sending…",
  sent: {
    title: "Thank you, we have your enquiry",
    body: "We will reply within 24 hours on business days.",
  },
  failed: "We could not send your enquiry. Please try again, or email us at",
} as const;
