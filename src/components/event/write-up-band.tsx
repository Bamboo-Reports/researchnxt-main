import Image from "next/image";
import { DownloadForm } from "@/components/forms/download-form";
import { EmbedGate } from "@/components/media/embed-gate";
import { VideoEmbed } from "@/components/media/video-embed";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getDownloadForm } from "@/content/download-forms";
import { embeds } from "@/content/embeds";
import type { Event as EventRecord } from "@/content/events";
import { delay } from "@/lib/motion";
import { EventBlocks } from "./event-blocks";

/**
 * The write-up band, and only where there is a write-up. An event whose record
 * is its recordings and its speakers goes straight from the title to the
 * sessions rather than opening on a banner with nothing under it.
 */
export function WriteUpBand({ event }: { event: EventRecord }) {
  /* An event with recordings leads with them: the poster stills are the
     artwork, so the banner is dropped and the write-up follows the sessions
     rather than preceding them. Everything else keeps the write-up band. */
  const hasSessions = Boolean(event.sessions?.length);
  const introBody = hasSessions ? undefined : event.body;

  /* The write-up band's left column. Where it is empty the facts stand on
     their own, so they run the full width rather than leaving a column of
     air beside them. */
  const hasPiece = Boolean(event.video || !hasSessions || introBody?.length);
  const hasAside = Boolean(event.facts?.length || event.jotformId);
  if (!hasPiece && !hasAside) return null;

  return (
    <Section spacing="default">
      <Container>
        {/* Two columns whenever there is anything to park beside the piece,
          on the interview pages' measurements so the two read as one
          template. With no piece the facts take the width instead. */}
        <div
          className={
            !hasPiece
              ? "grid gap-12"
              : hasAside
                ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] lg:gap-16"
                : "grid gap-12"
          }
        >
          {hasPiece ? (
            <div className="flex flex-col gap-8">
              {/* Where a recap has a highlights reel it opens with it, in
              place of the banner, which is the order the source uses. */}
              {event.video && "linkedInPost" in event.video ? (
                <div className="anim-rise">
                  <EmbedGate
                    src={`https://www.linkedin.com/embed/feed/update/${event.video.linkedInPost}?compact=1`}
                    title={event.video.caption}
                    {...embeds.linkedIn}
                    poster={event.image}
                    className="aspect-[71/45]"
                  />
                </div>
              ) : event.video ? (
                <div className="anim-rise">
                  <VideoEmbed
                    videoId={event.video.youTubeId}
                    poster={event.video.poster ?? event.image}
                    title={event.video.caption}
                  />
                </div>
              ) : (
                <Image
                  src={event.image}
                  alt={event.imageAlt}
                  width={1280}
                  height={583}
                  priority
                  className="anim-rise aspect-video w-full rounded-lg border border-line object-cover"
                />
              )}
              {introBody?.length ? (
                <div className="flex flex-col gap-5">
                  <EventBlocks blocks={introBody} />
                </div>
              ) : null}
            </div>
          ) : null}

          {/* The column beside the piece: the event's own facts where the
            source lists them, and the download form where it has one.
            A conference participation has neither, so the aside is
            dropped and the body runs the full width. */}
          {hasAside ? (
            <aside
              className={
                hasPiece
                  ? "flex flex-col gap-10 lg:sticky lg:top-32 lg:self-start"
                  : "flex flex-col gap-10"
              }
            >
              {event.facts?.length ? (
                /* Stacked beside a piece, spread across the width when
                   they stand alone. */
                <dl
                  className={
                    hasPiece
                      ? "flex flex-col"
                      : "grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
                  }
                >
                  {event.facts.map((fact, index) => (
                    <div
                      key={fact.label}
                      className={
                        hasPiece
                          ? `flex flex-col gap-1 py-4 ${
                              index > 0 ? "border-t border-line" : "pt-0"
                            }`
                          : "flex flex-col gap-1 border-t border-line pt-4"
                      }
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
              ) : null}

              {event.jotformId ? (
                <div
                  id="download"
                  className="anim-rise scroll-mt-32"
                  style={delay(160)}
                >
                  <DownloadForm form={getDownloadForm(event.jotformId)} />
                </div>
              ) : null}
            </aside>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
