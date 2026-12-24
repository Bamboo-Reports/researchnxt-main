import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Emphasised } from "@/components/ui/emphasis";
import { Section } from "@/components/ui/section";
import type { ReportLanding } from "@/content/resources";

/**
 * About the report. Held to a reading measure instead of running the full page
 * width, and the opening paragraph carries the weight so the band has a lead
 * rather than two paragraphs of equal voice.
 */
export function AboutBand({ report }: { report: ReportLanding }) {
  return (
    <Section spacing="tight">
      <Container>
        {/* The mockup's phone and tablet home: above the paragraphs, where
            the hero no longer shows it. Not `priority`, since it sits below
            the form and the fold. */}
        <Image
          src={report.hero.cover}
          alt={report.hero.coverAlt}
          width={768}
          height={909}
          className="mx-auto mb-8 w-52 sm:w-64 lg:hidden"
        />
        {/* Justified on user direction, with `hyphens-auto` so the flush
            right edge does not open rivers of white space between words. */}
        <div className="mx-auto flex max-w-[68ch] flex-col gap-5 text-justify hyphens-auto">
          {report.description.map((paragraph, index) => (
            <p
              key={paragraph}
              className={
                index === 0
                  ? "text-xl leading-relaxed text-ink"
                  : "text-lg leading-relaxed text-ink-soft"
              }
            >
              <Emphasised text={paragraph} />
            </p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
