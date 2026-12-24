import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ReportLanding } from "@/content/resources";
import { CardCountLayout, CardSpotlight } from "./card-layouts";

/**
 * Quick reads, sized to how many there are: one is a spotlight, a pair sits
 * centred, full rows keep the grid, and a count that would leave an orphan row
 * scrolls as a rail.
 */
export function QuickReadsBand({
  quickReads,
}: {
  quickReads: NonNullable<ReportLanding["quickReads"]>;
}) {
  return (
    <Section bordered spacing="tight">
      <Container>
        {quickReads.items.length === 1 ? (
          <CardSpotlight
            heading={quickReads.title}
            item={quickReads.items[0]}
            linkLabel="Read the article"
          />
        ) : (
          <>
            <SectionHeading
              title={quickReads.title}
              align="center"
              className="mb-10"
            />
            <CardCountLayout
              items={quickReads.items}
              label={quickReads.title}
            />
          </>
        )}
      </Container>
    </Section>
  );
}
