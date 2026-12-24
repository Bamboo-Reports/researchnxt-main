import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Event as EventRecord } from "@/content/events";
import { getExpertInterview, interviewHref } from "@/content/experts-view";
import { step } from "@/lib/motion";

/**
 * What the interviewees said, as the source runs it beside the recording: the
 * quote carries the card, the attribution sits under it, and the whole card is
 * the way into the full interview.
 */
export function QuotesBand({
  quotes,
  project,
}: {
  quotes: NonNullable<EventRecord["quotes"]>;
  project: string;
}) {
  return (
    <Section surface="subtle" bordered spacing="tight">
      <Container>
        <SectionHeading
          eyebrow="From the interviews"
          title="What the leaders said"
          className="mb-10"
        />
        <Reveal as="ul" className="grid gap-6 md:grid-cols-2">
          {quotes.map((quote, index) => {
            const interview = getExpertInterview(
              project,
              quote.interview,
            );
            if (!interview) return null;

            return (
              <li key={quote.interview} style={step(index)}>
                <Link
                  href={interviewHref(interview)}
                  className="flex h-full flex-col gap-5 rounded-lg border border-line bg-surface p-6 transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-8 rounded-[1px] bg-signal"
                  />
                  <blockquote className="text-title font-display-soft leading-snug text-ink">
                    {quote.text}
                  </blockquote>
                  <span className="mt-auto flex items-center gap-4">
                    {quote.image ? (
                      <Image
                        src={quote.image}
                        alt=""
                        width={112}
                        height={112}
                        loading="lazy"
                        sizes="56px"
                        className="size-14 shrink-0 rounded-full border border-line object-cover"
                      />
                    ) : null}
                    <span className="flex flex-col gap-0.5">
                      <span className="text-base font-semibold text-ink">
                        {quote.name}
                      </span>
                      <span className="text-sm leading-relaxed text-ink-soft">
                        {quote.role}
                      </span>
                      <span className="mt-1 text-sm font-semibold text-accent">
                        Read the full interview
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
