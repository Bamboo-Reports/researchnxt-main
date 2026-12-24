import { ExpertInsightsTabs } from "@/components/expert-insights-tabs";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ReportLanding } from "@/content/resources";
import { CardCountLayout, CardSpotlight } from "./card-layouts";

/**
 * Expert insights, one tab per AI maturity stage rather than all four stacked,
 * so the band stays short enough to read. Not every programme ran interviews,
 * so the band is skipped rather than left empty. A single group needs no tab
 * rail, and sizes itself to its count the same way the quick reads do: the
 * orphan rows the 3-up grid left on the 4- and 5-interview landings were the
 * tell.
 */
export function ExpertInsightsBand({
  expertInsights,
}: {
  expertInsights: NonNullable<ReportLanding["expertInsights"]>;
}) {
  return (
    <Section surface="subtle" bordered spacing="tight">
      <Container>
        {expertInsights.groups.length > 1 ? (
          <>
            <SectionHeading
              title={expertInsights.title}
              align="center"
              className="mb-8"
            />
            <ExpertInsightsTabs groups={expertInsights.groups} />
          </>
        ) : expertInsights.groups[0].items.length === 1 ? (
          <CardSpotlight
            heading={expertInsights.title}
            item={expertInsights.groups[0].items[0]}
            linkLabel="Read the interview"
          />
        ) : (
          <>
            <SectionHeading
              title={expertInsights.title}
              align="center"
              className="mb-8"
            />
            <CardCountLayout
              items={expertInsights.groups[0].items}
              label={expertInsights.title}
            />
          </>
        )}
      </Container>
    </Section>
  );
}
