import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ReportLanding } from "@/content/resources";
import { step } from "@/lib/motion";

/**
 * The report's chapters, in reading order. Not every report runs a chapter
 * band: the 2021 cloud microsite has none.
 */
export function ChaptersBand({
  expect,
}: {
  expect: NonNullable<ReportLanding["expect"]>;
}) {
  return (
    <Section surface="subtle" bordered spacing="tight">
      <Container>
        <SectionHeading
          title={expect.title}
          align="center"
          className="mb-10"
        />
        <Reveal className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {expect.sections.map((section, index) => (
            <div
              key={section.name}
              className="flex flex-col items-center border-t border-line pt-5 text-center"
              style={step(index)}
            >
              {section.image ? (
                <Image
                  src={section.image}
                  alt=""
                  width={1024}
                  height={1024}
                  className="size-20 object-contain"
                />
              ) : null}
              <h3 className="mt-4 text-title font-display-soft">
                {section.name}
              </h3>
              {/* The hard wraps in the copy only apply from `lg`, where the
                  column is wide enough for them; below that the `\n`
                  collapses to a space and the text wraps to the column. */}
              <p className="mt-2 whitespace-normal text-sm leading-relaxed text-ink-soft lg:whitespace-pre-line">
                {section.description}
              </p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
