import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ReportLanding } from "@/content/resources";
import { step } from "@/lib/motion";

/**
 * The programme's own facts, where the source page states them. A short
 * definition list, the same device the event pages use.
 */
export function FactsBand({
  facts,
}: {
  facts: NonNullable<ReportLanding["facts"]>;
}) {
  return (
    <Section bordered spacing="tight">
      <Container>
        <Reveal
          as="dl"
          className="mx-auto grid max-w-4xl gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {facts.map((fact, index) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1 border-t border-line pt-4"
              style={step(index)}
            >
              <dt className="text-sm font-semibold text-ink-muted">
                {fact.label}
              </dt>
              <dd className="text-base leading-relaxed text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
