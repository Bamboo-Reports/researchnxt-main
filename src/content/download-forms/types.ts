/** The fields a download form can ask for. Each form uses a subset. */
export type DownloadFieldName =
  | "firstName"
  | "lastName"
  | "jobTitle"
  | "company"
  | "email"
  | "phone"
  | "city"
  | "companySize"
  | "country"
  | "question";

/** A run of consent text; segments with an `href` render as links. */
export type ConsentSegment = { text: string; href?: string };

export type DownloadFormConfig = {
  /** The Jotform the entries land in. It must stay free of a captcha. */
  id: string;
  /** Jotform's name for each field, in page order. A field left out is not asked. */
  fields: Partial<Record<DownloadFieldName, string>>;
  /** Refuse free email providers, as the Jotform itself does. */
  workEmailOnly: boolean;
  /** Label and options of the `question` dropdown. Options must match the Jotform. */
  question?: { label: string; options: readonly string[]; defaultValue?: string };
  consent: {
    field: string;
    /** The Jotform option's own value, markup included, so entries stay uniform. */
    value: string;
    segments: readonly ConsentSegment[];
    required: boolean;
  };
  /**
   * What the visitor gets, as set on the Jotform's thank-you page. This site
   * opens it itself, so a change there has to be repeated here.
   */
  delivery: { kind: "file" | "page"; url: string };
};
