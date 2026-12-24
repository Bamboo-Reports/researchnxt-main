import type { JobOpening } from "./types";

/** Copy transcribed from https://researchnxt.com/career/ */

export const careersHero = {
  title: "Careers",
  /** Search-snippet length; the page lede runs longer than a SERP shows. */
  metaDescription:
    "Open roles at Research NXT: join the team revolutionising market research, in office or remote, and apply directly on this page.",
  lede:
    "We take pride in offering a vibrant and fulfilling work environment. Whether working in the office or remotely, you can be part of our team dedicated to revolutionising the market research industry globally.",
} as const;

/** Band headings on the careers page. */
export const careersBands = {
  openings: "Positions we are currently hiring for",
  apply: "What are you looking for in your next job?",
  applyBody: "Fill in your details and attach your latest resume. For questions about a role, write to",
} as const;

export const openings: JobOpening[] = [
  {
    slug: "sales-development-representative",
    title: "Sales Development Representative",
    summary:
      "Drive end-to-end client acquisition by conducting product demos and managing the full sales cycle from demonstration to closure.",
  },
];

/** The application form. Every option, and each opening's title, must match
    the options on the Jotform. */
export const applicationForm = {
  labels: {
    firstName: "First name",
    lastName: "Last name",
    email: "Email",
    phone: "Mobile phone",
    qualification: "Qualification",
    role: "Position you are applying for",
    city: "Current city",
    source: "How did you hear about us?",
    working: "Are you currently working?",
    experience: "Total job experience",
    notice: "Notice period with current employer",
    joining: "How soon can you join?",
    files: "Upload your latest resume",
  },
  hints: {
    files: "PDF preferred. Word documents also work, up to 10 MB each.",
  },
  selectPlaceholder: "Please select",
  options: {
    qualification: ["Undergraduate", "Graduate", "Pursuing Masters", "Completed Masters"],
    source: [
      "Through Website",
      "Google or Web Research",
      "LinkedIn",
      "Indeed",
      "Internshala",
      "Research NXT Employee",
      "Friend",
      "Job Portal",
      "Others",
    ],
    working: ["Yes", "No"],
    experience: ["< 1 Year", "1 - 2 Years", "2 - 4 Years", "> 4 Years"],
    notice: ["Can Join Immediately", "15 days", "30 days", "> 30 days"],
    joining: ["Immediately", "15 Days", "30 Days", ">30 Days"],
  },
  errors: {
    firstName: "Enter your first name.",
    lastName: "Enter your last name.",
    email: "Enter your email address.",
    emailInvalid: "Enter a valid email address.",
    phone: "Enter your mobile number.",
    phoneInvalid: "Enter a valid mobile number.",
    qualification: "Choose your qualification.",
    role: "Choose a position.",
    city: "Enter your current city.",
    source: "Choose how you heard about us.",
    working: "Tell us whether you are currently working.",
    experience: "Choose your total experience.",
    notice: "Choose your notice period.",
    joining: "Tell us how soon you can join.",
    files: "Attach your resume.",
    fileType: "Attach your resume as a PDF or Word document.",
    fileSize: "Each file must be 10 MB or smaller.",
  },
  privacy: "We use these details and your resume to consider your application.",
  submit: "Send application",
  sending: "Sending…",
  sent: {
    title: "Thank you, we have your application",
    body: "Our HR team will review it and get in touch if your profile matches the role.",
  },
  failed: "We could not send your application. Please try again, or email your resume to",
} as const;
