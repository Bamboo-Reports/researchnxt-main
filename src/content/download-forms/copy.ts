/** Copy shared by every download form. */
export const downloadFormCopy = {
  name: "Download the report",
  labels: {
    firstName: "First name",
    lastName: "Last name",
    jobTitle: "Job title",
    company: "Company",
    email: "Email",
    workEmail: "Work email",
    phone: "Phone",
    city: "City",
    companySize: "Company size",
    country: "Country",
  },
  selectPlaceholder: "Please select",
  errors: {
    firstName: "Enter your first name.",
    lastName: "Enter your last name.",
    jobTitle: "Enter your job title.",
    company: "Enter your company.",
    email: "Enter your email.",
    emailInvalid: "Enter a valid email address.",
    emailFree: "Use your work email. Free email accounts are not accepted.",
    phoneInvalid: "Enter a valid phone number.",
    city: "Enter your city.",
    question: "Choose an answer.",
    consent: "Tick the box to continue.",
  },
  sending: "Sending…",
  file: {
    submit: "Download now",
    sentTitle: "Thank you, your download is starting",
    sentBody: "If nothing happens in a few seconds, use the button below.",
    again: "Download again",
  },
  page: {
    submit: "Read the report",
    sentTitle: "Thank you, the report is opening",
    sentBody: "If nothing happens in a few seconds, use the button below.",
    again: "Open the report",
  },
  failed: "We could not submit the form. Please try again, or email us at",
} as const;

/** The company size options of the Jotform dropdowns. */
export const companySizes = [
  "1 - 15 employees",
  "16 - 50 employees",
  "51 - 200 employees",
  "201 - 500 employees",
  "501 - 2000 employees",
  "2000+ employees",
] as const;

export const defaultCountry = "India";
