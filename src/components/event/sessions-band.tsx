import { VideoEmbed } from "@/components/media/video-embed";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Event as EventRecord } from "@/content/events";
import { step } from "@/lib/motion";
import { EventBlocks } from "./event-blocks";

/**
 * The programme as it ran. The opening session leads at full width because it
 * is the keynote and the source page gives it the same weight; the rest sit
 * three up beneath it.
 */
export function SessionsBand({
  event,
  sessions,
}: {
  event: EventRecord;
  sessions: NonNullable<EventRecord["sessions"]>;
}) {
  return (
    <Section bordered spacing="tight">
      <Container>
        <SectionHeading
          eyebrow="From the day"
          title="Watch the sessions"
          className="mb-10"
        />
        <Reveal
          as="ul"
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sessions.map((session, index) => {
            /* The opening session runs the width of the band with its
               label set beside it, so the row that follows reads as the
               rest of the programme rather than as four equal clips.
               A lone recording has no row to lead, so it stacks instead:
               the film at the reading measure with its name under it,
               rather than a caption stranded in an empty right column. */
            const only = sessions.length === 1;
            const lead = index === 0 && !only;

            return (
              <li
                key={session.videoId}
                style={step(index)}
                className={
                  only
                    ? "mx-auto flex w-full max-w-4xl flex-col gap-4 lg:col-span-3"
                    : lead
                      ? "grid items-center gap-6 lg:col-span-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10"
                      : "flex flex-col gap-4"
                }
              >
                <VideoEmbed
                  videoId={session.videoId}
                  poster={session.poster}
                  title={`${session.kind}: ${session.title}`}
                />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-ink-muted">
                    {session.kind}
                  </span>
                  <span
                    className={
                      lead || only
                        ? "text-title font-display-soft text-ink"
                        : "text-base leading-relaxed text-ink"
                    }
                  >
                    {session.title}
                  </span>
                </div>
              </li>
            );
          })}
        </Reveal>

        {/* The write-up sits here rather than above, because the
            recordings are what the page leads with. */}
        {event.body?.length ? (
          <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8">
            <EventBlocks blocks={event.body} headingAs="h3" />
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
