import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Event as EventRecord } from "@/content/events";
import { getSuccessStory, successStoryHref } from "@/content/success-stories";
import { delay } from "@/lib/motion";

/**
 * The client half of the engagement, on the report landing's own measurements
 * so the two pages carry one band: the microsite's testimonial artwork and the
 * CTA at left, the engagement facts at right. The band is dropped whole if the
 * story record is ever renamed away.
 */
export function ClientStoryBand({
  clientStory,
  project,
}: {
  clientStory: NonNullable<EventRecord["clientStory"]>;
  project: string;
}) {
  const story = getSuccessStory(project, clientStory.story);
  if (!story) return null;

  return (
    <Section bordered spacing="tight">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="anim-rise flex flex-col gap-5">
            <SectionHeading title="Client success story" size="headline" />
            <Link
              href={successStoryHref(story)}
              className="group block max-w-[32rem] overflow-hidden rounded-lg border border-line transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
            >
              <Image
                src={clientStory.card}
                alt={story.title}
                width={1024}
                height={576}
                loading="lazy"
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="aspect-video w-full object-cover"
              />
            </Link>
            <div className="pt-1">
              <Button href={successStoryHref(story)} variant="secondary">
                Read the story
              </Button>
            </div>
          </div>

          {/* Verbatim from the source, pipes, capitals and en dash
              included, as the report landing carries them. */}
          <dl
            className="anim-rise grid gap-x-8 gap-y-5 sm:grid-cols-2"
            style={delay(120)}
          >
            {clientStory.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 border-t border-line pt-4"
              >
                <dt className="text-sm font-semibold text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="text-base leading-relaxed text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
