import { FigureValue } from "@/components/motion/figure-value";
import { Reveal } from "@/components/motion/reveal";
import { RemixIcon } from "@/components/ui/remix-icon";
import { step } from "@/lib/motion";

/** Official Remix glyphs matched to existing report theme names. */
const THEME_GLYPHS = {
  "route": "route-line",
  "coins": "coins-line",
  "tap": "smartphone-line",
  "waveform": "voiceprint-line",
  "sliders": "equalizer-line",
  "nodes": "node-tree",
  "laptop": "macbook-line",
  "chip": "cpu-line",
  "bulb": "lightbulb-line",
  "chart": "bar-chart-line",
  "target": "focus-3-line",
  "heart": "heart-line",
  "chat": "discuss-line",
  "flag": "flag-line",
  "gear": "settings-3-line",
  "compass": "compass-3-line"
} as const;

type ThemeGlyphName = keyof typeof THEME_GLYPHS;

/**
 * Keyword to glyph, first match wins; ordered so the specific beats the
 * general ("Service Delivery Innovations" is a bulb before "delivery" can
 * make it a route, "Data is the currency" is coins before "data" makes it
 * a chart). Checked against every label the two index reports carry.
 */
const THEME_KEYWORDS: [RegExp, ThemeGlyphName][] = [
  [/personali[sz]ation/i, "target"],
  [/empathy/i, "heart"],
  [/engagement/i, "chat"],
  [/success/i, "flag"],
  [/tech-powered/i, "gear"],
  [/innovation/i, "bulb"],
  /* Added for the figure-led sets, where the claim is a sentence rather
     than a label: checked against every highlight the reports carry. */
  [/technology stack|tech stack/i, "nodes"],
  [/\bvideo\b/i, "waveform"],
  [/social media|channel/i, "tap"],
  [/plan to|intend to|next year/i, "flag"],
  [/budget|ad spend|invested|gifting/i, "coins"],
  [/effective|effectiveness/i, "chart"],
  [/optimis|programme/i, "sliders"],
  [/align sales|collaborate|pipeline/i, "nodes"],
  [/\bABM\b|target accounts/i, "target"],
  [/\bemail\b/i, "chat"],
  [/\bmobile\b/i, "tap"],
  [/last-mile|delivery/i, "route"],
  [/currency|revenue/i, "coins"],
  [/audio/i, "waveform"],
  [/self-service/i, "sliders"],
  [/supply/i, "nodes"],
  [/remote|virtual/i, "laptop"],
  [/data/i, "chart"],
  [/\bai\b/i, "chip"],
  [/digital/i, "tap"],
];

function themeGlyph(label: string): ThemeGlyphName {
  for (const [pattern, glyph] of THEME_KEYWORDS) {
    if (pattern.test(label)) return glyph;
  }
  return "compass";
}

function ThemeIcon({ name }: { name: ThemeGlyphName }) {
  return <RemixIcon name={THEME_GLYPHS[name]} className="size-5" />;
}

/**
 * Splits a finding that leads with a figure into its parts, so the number
 * can be pulled out into the tabular figure face: currency prefix, numeric
 * head, percent mark, spelled-out unit, then the claim. "83% of consumers
 * choose email" and "$385 billion worth of ad budgets" both match; a label
 * like "Digital-First Approach" does not, and stays a label.
 */
const FIGURE_LEAD =
  /^([$€£]?)(\d[\d,.]*)(%?)((?:\s(?:billion|million|trillion|lakh|crore|bn|mn|x))?)\s+(.+)$/i;

/**
 * The highlights band's two treatments, chosen by the copy itself: a card
 * plate for figure-led findings, a ruled index for plain labels. Mixed sets
 * use the plate, where an unfigured finding leads it at full width, since a
 * claim with no number is the headline of the set rather than one more row
 * of it.
 */
export function HighlightsBand({ items }: { items: string[] }) {
  const parsed = items.map((item) => {
    const match = FIGURE_LEAD.exec(item);
    return match
      ? {
          item,
          prefix: match[1],
          head: match[2],
          percent: match[3],
          unit: match[4],
          claim: match[5],
        }
      : { item };
  });
  const figures = parsed.filter((p) => "head" in p && p.head).length;

  /* No figures anywhere: the index, set as a ruled specimen plate. One
     hairline mesh (a 1px line ground showing through the cell gaps), each
     cell a theme with its glyph in the solutions pages' icon chip, so the
     band reads as one instrument plate rather than the source's floating
     white cards. Columns divide the count exactly so the plate is always
     a full rectangle. */
  if (figures === 0) {
    const columns =
      items.length % 5 === 0
        ? "lg:grid-cols-5"
        : items.length % 4 === 0
          ? "lg:grid-cols-4"
          : "lg:grid-cols-3";
    return (
      <Reveal
        as="ul"
        className={`mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line ${columns}`}
      >
        {items.map((item, index) => (
          <li
            key={item}
            className="flex flex-col items-start gap-4 bg-surface-subtle p-5 sm:p-6"
            style={step(index)}
          >
            <span className="grid size-11 place-items-center rounded-md bg-accent-soft text-accent">
              <ThemeIcon name={themeGlyph(item)} />
            </span>
            <span className="text-base font-semibold leading-snug text-ink">
              {item}
            </span>
          </li>
        ))}
      </Reveal>
    );
  }

  /* Figures: a card plate. A set of statistics reads as a set of separate
     findings, so each gets its own card with its theme glyph, the figure at
     display size on the tabular face, and the claim as a sentence beneath.
     A finding with no figure is the headline of the set rather than one more
     row of it, so it leads the plate at full width. */
  const labels = parsed.filter((entry) => !("claim" in entry));
  const stats = parsed.filter((entry) => "claim" in entry);

  /* Never more than three across: these claims are sentences, and a fourth
     column squeezes them to two words a line. */
  const columns =
    stats.length === 2
      ? "sm:grid-cols-2"
      : stats.length === 4
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <Reveal
      as="ul"
      className={`mx-auto grid max-w-6xl gap-4 sm:gap-5 ${columns}`}
    >
      {labels.map((entry, index) => (
        <li
          key={entry.item}
          style={step(index)}
          className="flex items-start gap-5 rounded-lg border border-accent-soft bg-accent-soft p-6 sm:col-span-full sm:items-center"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-md bg-surface text-accent">
            <ThemeIcon name={themeGlyph(entry.item)} />
          </span>
          <span className="text-title font-display-soft text-ink">
            {entry.item}
          </span>
        </li>
      ))}

      {stats.map((entry, index) => (
        <li
          key={entry.item}
          style={step(labels.length + index)}
          className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-6"
        >
          <span className="grid size-11 place-items-center rounded-md bg-accent-soft text-accent">
            <ThemeIcon name={themeGlyph(entry.claim ?? entry.item)} />
          </span>
          <span className="text-display-sm font-figure font-display text-ink">
            {entry.prefix}
            <FigureValue value={`${entry.head}${entry.percent}`} />
            {entry.unit ? (
              <span className="text-headline">{entry.unit}</span>
            ) : null}
          </span>
          <span className="text-base leading-relaxed text-ink-soft">
            {entry.claim}
          </span>
        </li>
      ))}
    </Reveal>
  );
}
