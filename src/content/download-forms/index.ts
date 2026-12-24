/**
 * The report download forms, one per Jotform. Reports, articles, interviews
 * and events carry a `jotformId`, and the page looks the form up here.
 *
 * Field names, options and consent values were read from the live Jotforms, and
 * each delivery link from the form's thank-you page setting, on 2026-12-24.
 */

import type { ConsentSegment, DownloadFormConfig } from "./types";

const privacyPolicy = "/privacy-policy";

const policyConsent: ConsentSegment[] = [
  { text: "I Agree to Research NXT's " },
  { text: "Policy T&C", href: privacyPolicy },
];
const policyValue =
  'I Agree to Research NXT\'s <a target="_blank" href="https://www.researchnxt.com/policy/" rel="nofollow"> Policy T&C</a>';
/** Some forms carry an invisible filler character (U+3164) before the text. */
const paddedPolicyValue = `\u3164${policyValue}`;

/** Worded exactly as on the Jotforms, "and you that you have" included. */
const salesforceConsent: ConsentSegment[] = [
  {
    text: "By submitting this form, you agree to have your contact information, including email, passed on to Salesforce for the purpose of following up on your interests and you that you have read and agree to ",
  },
  { text: "Research NXT's Privacy Policy", href: privacyPolicy },
  { text: ", and also the " },
  {
    text: "Salesforce Privacy Statement.",
    href: "https://www.salesforce.com/in/company/privacy/",
  },
];
const linkStyle = 'style="color: inherit; text-decoration: underline;" rel="nofollow"';
const salesforceValue =
  "By submitting this form, you agree to have your contact information, including email, passed on to Salesforce for the purpose of following up on your interests and you that you have read and agree to" +
  `<a target="_blank" href="https://www.researchnxt.com/policy/" ${linkStyle}><strong> Research NXT's Privacy Policy</strong></a>, and also the ` +
  `<a target="_blank" href="https://www.salesforce.com/in/company/privacy/" ${linkStyle}><strong>Salesforce Privacy Statement.</strong></a>`;

/** The Implementor's Guide editions share one set of fields. */
const guideFields = {
  firstName: "q3_firstName",
  lastName: "q4_lastName",
  jobTitle: "q36_jobTitle",
  company: "q40_companyName40",
  email: "q39_email39",
  phone: "q37_phoneNo",
  companySize: "q42_size42",
  country: "q43_country",
};

/** Forms made in 2019 to 2021. */
const upperCaseFields = {
  firstName: "q7_FNAME",
  lastName: "q8_LNAME",
  email: "q4_EMAIL",
  phone: "q15_typeA",
};

/** Forms made in 2018. */
const lowerCaseFields = {
  firstName: "q7_firstName",
  lastName: "q8_lastName",
  email: "q4_email",
  phone: "q9_typeA",
};

/** The PDFs are served by the download manager on bambooreports.io. */
const file = (downloadId: number) =>
  ({
    kind: "file",
    url: `https://bambooreports.io/?sdm_process_download=1&download_id=${downloadId}`,
  }) as const;

const forms: DownloadFormConfig[] = [
  {
    // Implementor's Guide to AI
    id: "252512579059463",
    fields: guideFields,
    workEmailOnly: true,
    consent: {
      field: "q48_typeA[]",
      value: salesforceValue,
      segments: salesforceConsent,
      required: false,
    },
    delivery: file(26),
  },
  {
    // Implementor's Guide to AI, manufacturing edition
    id: "253070747406456",
    fields: guideFields,
    workEmailOnly: true,
    consent: {
      field: "q50_typeA50",
      value: salesforceValue,
      segments: salesforceConsent,
      required: true,
    },
    delivery: file(27),
  },
  {
    // Implementor's Guide to AI, RCG edition
    id: "253342944388466",
    fields: guideFields,
    workEmailOnly: true,
    consent: {
      field: "q46_typeA",
      value: salesforceValue,
      segments: salesforceConsent,
      required: false,
    },
    delivery: file(33),
  },
  {
    // Implementor's Guide to AI, FINS edition
    id: "253343061174450",
    fields: guideFields,
    workEmailOnly: true,
    consent: {
      field: "q46_typeA",
      value: salesforceValue,
      segments: salesforceConsent,
      required: true,
    },
    delivery: file(30),
  },
  {
    // Four Waves of AI
    id: "251140437587458",
    fields: {
      firstName: "q3_firstName",
      lastName: "q34_lastName",
      jobTitle: "q35_jobTitle",
      company: "q4_companyName",
      email: "q5_email",
      phone: "q33_number",
      companySize: "q37_companySize",
      country: "q38_country",
    },
    workEmailOnly: true,
    consent: {
      field: "q27_researchNxts[]",
      value: `<span style="font-size: 10px;">${salesforceValue}</span>`,
      segments: salesforceConsent,
      required: false,
    },
    delivery: file(28),
  },
  {
    // Automation in campaign management
    id: "243521499246462",
    fields: {
      firstName: "q3_firstName",
      lastName: "q4_lastName",
      company: "q50_companyName",
      email: "q5_email",
      phone: "q33_number",
    },
    workEmailOnly: true,
    consent: {
      field: "q51_typeA",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: file(34),
  },
  {
    // Unlocking the power of unified CX
    id: "250201862296454",
    fields: {
      firstName: "q3_firstName",
      lastName: "q4_lastName",
      company: "q48_company",
      email: "q39_email39",
      phone: "q37_phoneNo",
    },
    workEmailOnly: true,
    consent: {
      field: "q50_typeA[]",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: file(8),
  },
  {
    // Navigating corporate commute for GCCs in India
    id: "260490193043452",
    fields: {
      firstName: "q3_firstName",
      lastName: "q4_lastName",
      company: "q40_companyName40",
      email: "q39_email39",
      phone: "q37_phoneNo",
      city: "q45_city",
      question: "q49_typeA",
    },
    workEmailOnly: true,
    question: {
      label: "Do you currently run an employee commute program?",
      options: [
        "Yes, we have an active commute program",
        "No, but we are planning to introduce one",
        "Not yet, we haven’t explored it so far",
        "No, and we do not intend to offer one",
      ],
    },
    consent: {
      field: "q27_researchNxts[]",
      value: policyValue.replace("Agree to ", "Agree to\u00a0"),
      segments: policyConsent,
      required: true,
    },
    delivery: file(25),
  },
  {
    // Transforming CX through GCCs. The company field really is "lastName34".
    id: "241762483249463",
    fields: {
      firstName: "q3_firstName",
      lastName: "q4_lastName",
      company: "q34_lastName34",
      email: "q5_email",
      phone: "q33_number",
    },
    workEmailOnly: true,
    consent: {
      field: "q37_typeA37",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: file(36),
  },
  {
    // Cloud computing in the new normal and beyond
    id: "211600107593446",
    fields: {
      firstName: "q3_firstName",
      lastName: "q4_lastName",
      email: "q5_email",
      phone: "q15_phoneNo",
    },
    workEmailOnly: true,
    consent: {
      field: "q29_researchNxts29",
      value: "I Agree to Research NXT's Policy T&C",
      segments: policyConsent,
      required: true,
    },
    delivery: file(37),
  },
  {
    // Best of business strategies, South East Asia, 2021
    id: "211602133570442",
    fields: upperCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q18_typeA18",
      value: paddedPolicyValue,
      segments: policyConsent,
      required: false,
    },
    delivery: file(40),
  },
  {
    // AI Led Personalization, 2020. A web report on this site, not a PDF.
    id: "200151888635458",
    fields: upperCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q16_typeA16",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: {
      kind: "page",
      url: "/resources/reports-whitepapers/ai-led-personalization/report",
    },
  },
  {
    // Content Marketing Done Right
    id: "90447985712467",
    fields: upperCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q16_typeA16",
      value: policyValue,
      segments: policyConsent,
      required: false,
    },
    delivery: file(41),
  },
  {
    // State of consumer engagement, GCC 2019
    id: "92538569205465",
    fields: upperCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q16_typeA16",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: file(43),
  },
  {
    // Corporate gifting trends, India 2019
    id: "83171595973469",
    fields: upperCaseFields,
    workEmailOnly: false,
    consent: {
      field: "q16_typeA16",
      value: policyValue,
      segments: policyConsent,
      required: true,
    },
    delivery: file(47),
  },
  {
    // Publisher's guide to smarter monetization
    id: "200331930902443",
    fields: { ...upperCaseFields, question: "q17_areYou17" },
    workEmailOnly: true,
    question: {
      label: "Are you willing to monetize your website?",
      options: ["Yes", "No"],
      defaultValue: "Yes",
    },
    consent: {
      field: "q18_typeA18",
      value: paddedPolicyValue,
      segments: policyConsent,
      required: false,
    },
    delivery: file(46),
  },
  {
    // ABM best practices, India 2018. The consent is Jotform's terms widget,
    // which records the word "Accepted".
    id: "80661672684465",
    fields: lowerCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q13_typeA13",
      value: "Accepted",
      segments: [
        { text: "I agree to " },
        { text: "Research NXT’s Policy T&C", href: privacyPolicy },
      ],
      required: true,
    },
    delivery: file(44),
  },
  {
    // B2C marketing automation, India 2017
    id: "81703707306453",
    fields: lowerCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q15_typeA15",
      value: `\u3164 ${policyValue}`,
      segments: policyConsent,
      required: false,
    },
    delivery: file(45),
  },
  {
    // eTutoring best practices, 2016
    id: "81703041906450",
    fields: lowerCaseFields,
    workEmailOnly: true,
    consent: {
      field: "q15_typeA15",
      value: paddedPolicyValue,
      segments: policyConsent,
      required: false,
    },
    delivery: file(48),
  },
];

/** Throws on an unknown id, so a page with a mistyped one fails the build. */
export function getDownloadForm(id: string): DownloadFormConfig {
  const form = forms.find((item) => item.id === id);
  if (!form) throw new Error(`No download form is configured for Jotform ${id}`);
  return form;
}
