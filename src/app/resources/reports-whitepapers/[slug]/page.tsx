import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuoteCarousel } from "@/components/quote-carousel";
import { AboutBand } from "@/components/report-landing/about-band";
import { ChaptersBand } from "@/components/report-landing/chapters-band";
import { CreditsBand } from "@/components/report-landing/credits-band";
import { ExpertInsightsBand } from "@/components/report-landing/expert-insights-band";
import { FactsBand } from "@/components/report-landing/facts-band";
import { HighlightsBand } from "@/components/report-landing/highlights-band";
import { OfferBand } from "@/components/report-landing/offer-band";
import { QuickReadsBand } from "@/components/report-landing/quick-reads-band";
import { ReportHero } from "@/components/report-landing/report-hero";
import { SpotlightBand } from "@/components/report-landing/spotlight-band";
import { StatsBento } from "@/components/stats-band";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getReportLanding, reportLandings } from "@/content/resources";
import { og } from "@/lib/og";

/**
 * Landing page template for a single report, mirroring the structure of the
 * live WordPress microsites: hero with the cover and the download form,
 * description, chapters, quick reads, expert insights by AI maturity stage,
 * sponsor credits. Every report in `content/resources/` gets its own page
 * here; only the data differs.
 *
 * The page runs on `tight` bands throughout rather than the site's `default`
 * rhythm. It is a single-decision landing read in one scroll, so the bands are
 * separated by surface and hairline rather than by a lot of air; the pulse
 * comes from the interval inside each band instead.
 */

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return reportLandings.map((report) => ({ slug: report.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const report = getReportLanding(slug);
  if (!report) return {};

  return {
    title: report.metaTitle,
    description: report.metaDescription,
    alternates: {
      canonical: `/resources/reports-whitepapers/${report.slug}`,
    },
    openGraph: og(report.hero.cover),
  };
}

export default async function ReportLandingPage({ params }: Params) {
  const { slug } = await params;
  const report = getReportLanding(slug);
  if (!report) notFound();

  /* Most spotlights close the page; one that mirrors a source microsite's
     order can ask to sit above the interviews instead. */
  const leadingSpotlights =
    report.spotlights?.filter((s) => s.beforeInterviews) ?? [];
  const trailingSpotlights =
    report.spotlights?.filter((s) => !s.beforeInterviews) ?? [];

  return (
    <main id="main">
      <ReportHero report={report} />
      <AboutBand report={report} />
      {report.expect ? <ChaptersBand expect={report.expect} /> : null}

      {/* Figures about the research itself, where the report carries them.
          The site's own stat tiles, so the numbers count up as they do on
          About and the solution pages. */}
      {report.figures ? (
        <Section bordered spacing="tight">
          <Container>
            <SectionHeading
              title={report.figures.title}
              align="center"
              className="mb-10"
            />
            <StatsBento stats={report.figures.items} />
          </Container>
        </Section>
      ) : null}

      {/* Headline findings, where the report lists them instead of chapters.
          Two treatments, chosen by what the copy actually is. Findings that
          lead with a figure become a card plate: one card each, the theme
          glyph, the figure at display size on the tabular face and the claim
          beneath, counting up on first view. Labels without figures
          become an index instead: the report's themes set as a ruled
          specimen plate, since a card with no number in it would fake a
          depth the label does not have. */}
      {report.highlights ? (
        <Section surface="subtle" bordered spacing="tight">
          <Container>
            <SectionHeading
              title={report.highlights.title}
              align="center"
              className="mb-10"
            />
            <HighlightsBand items={report.highlights.items} />
          </Container>
        </Section>
      ) : null}

      {report.offer ? <OfferBand offer={report.offer} /> : null}

      {report.facts?.length ? <FactsBand facts={report.facts} /> : null}

      {report.quickReads ? (
        <QuickReadsBand quickReads={report.quickReads} />
      ) : null}

      {leadingSpotlights.map((spotlight, bandIndex) => (
        <SpotlightBand
          key={spotlight.title}
          spotlight={spotlight}
          bandIndex={bandIndex}
        />
      ))}

      {report.expertInsights ? (
        <ExpertInsightsBand expertInsights={report.expertInsights} />
      ) : null}

      {trailingSpotlights.map((spotlight, bandIndex) => (
        <SpotlightBand
          key={spotlight.title}
          spotlight={spotlight}
          bandIndex={bandIndex}
        />
      ))}

      {/* The participants' own words, straight from the microsite's quote
          cards, sitting between the interviews and the credits. No heading:
          the cards say who is speaking, and the band reads as a breather. */}
      {report.voices ? (
        <Section bordered spacing="tight">
          <Container>
            <QuoteCarousel voices={report.voices} />
          </Container>
        </Section>
      ) : null}

      {report.credits ? <CreditsBand credits={report.credits} /> : null}
    </main>
  );
}
