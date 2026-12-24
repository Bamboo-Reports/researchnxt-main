import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Event as EventRecord } from "@/content/events";
import { delay } from "@/lib/motion";

/**
 * The report the event launched. Copy at left on the reading measure, the
 * cover mockup at right, which is the order the source panel uses and the one
 * the report landings already follow.
 */
export function ReportBand({
  report,
  href,
}: {
  report: NonNullable<EventRecord["reportBand"]>;
  href: string;
}) {
  return (
    <Section bordered spacing="tight">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="anim-rise flex flex-col gap-6">
            <SectionHeading
              title={report.title}
              lede={report.subtitle}
              size="headline"
            />
            {report.facts?.length ? (
              <ul className="flex flex-col gap-3">
                {report.facts.map((fact) => (
                  <li
                    key={fact.label}
                    className="flex gap-3 text-base leading-relaxed text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-3 shrink-0 rounded-[1px] bg-signal"
                    />
                    <span>
                      <span className="font-semibold text-ink">
                        {fact.label}
                      </span>
                      , {fact.value}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="pt-1">
              <Button href={href}>Read the full report</Button>
            </div>
          </div>

          <Image
            src={report.artwork}
            alt={report.artworkAlt}
            width={768}
            height={912}
            loading="lazy"
            sizes="(min-width: 1024px) 28rem, 70vw"
            className="anim-rise mx-auto w-full max-w-sm lg:justify-self-end"
            style={delay(120)}
          />
        </div>
      </Container>
    </Section>
  );
}
