import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ClientStoryBand } from "@/components/event/client-story-band";
import { EventBlocks } from "@/components/event/event-blocks";
import { QuotesBand } from "@/components/event/quotes-band";
import { ReportBand } from "@/components/event/report-band";
import { SessionsBand } from "@/components/event/sessions-band";
import { SpeakersBand } from "@/components/event/speakers-band";
import { WriteUpBand } from "@/components/event/write-up-band";
import { EmbedGate } from "@/components/media/embed-gate";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { embeds } from "@/content/embeds";
import { eventHref, events, eventsLibrary, getEvent } from "@/content/events";
import { getInsightProject } from "@/content/insights";
import { step } from "@/lib/motion";
import { og } from "@/lib/og";

/**
 * One event. An event is a record of something that already happened, so the
 * page leads with what it was and who spoke rather than with a sign-up: the
 * facts sit beside the image, and each speaker links to their interview where
 * one is published.
 */

type Params = { params: Promise<{ project: string; event: string }> };

export function generateStaticParams() {
  return events.map((event) => ({
    project: event.project,
    event: event.slug,
  }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { project, event: slug } = await params;
  const event = getEvent(project, slug);
  if (!event) return {};

  return {
    title: event.metaTitle,
    description: event.metaDescription,
    alternates: { canonical: eventHref(event) },
    openGraph: og(event.image),
  };
}

export default async function EventPage({ params }: Params) {
  const { project, event: slug } = await params;
  const event = getEvent(project, slug);
  if (!event) notFound();

  const programme = getInsightProject(project);
  const reportHref = programme?.reportSlug
    ? `/resources/reports-whitepapers/${programme.reportSlug}`
    : undefined;

  return (
    <main id="main">
      {/* Hero. The title carries the piece, so the band stays a slim wash
          with the trail back to the library above it. */}
      <Section spacing="tight" className="hero-wash border-b border-line">
        <Container>
          <div className="anim-rise flex flex-col gap-8" style={step(0)}>
            {/* An event with no programme record (the Bamboo Reports
                roundtable, the conference participations) ends the trail at
                the library. */}
            <Breadcrumbs
              items={[
                { label: eventsLibrary.title, href: "/resources/events" },
                ...(programme
                  ? [{ label: programme.name, href: reportHref }]
                  : []),
              ]}
            />
            <h1 className="max-w-[24ch] text-display-sm font-display text-ink">
              {event.title}
            </h1>
            {event.lede ? (
              <p className="max-w-[64ch] text-lg leading-relaxed text-ink-soft">
                {event.lede}
              </p>
            ) : null}
          </div>
        </Container>
      </Section>

      <WriteUpBand event={event} />

      {event.sessions?.length ? (
        <SessionsBand event={event} sessions={event.sessions} />
      ) : null}

      {event.quotes?.length ? (
        <QuotesBand quotes={event.quotes} project={event.project} />
      ) : null}

      {event.speakers?.length ? (
        <SpeakersBand speakers={event.speakers} project={event.project} />
      ) : null}

      {/* Photographs from the day, below the speakers so the record of who
          was in the room precedes the pictures of it. Each is a plain
          image: captioning sixteen of them "attendees at the roundtable"
          would say nothing. */}
      {event.gallery?.images.length ? (
        <Section bordered spacing="tight">
          <Container>
            <SectionHeading title={event.gallery.title} className="mb-10" />
            <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {event.gallery.images.map((photo, index) => (
                <Image
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
                  style={step(index)}
                  className="aspect-[4/3] w-full rounded-md border border-line object-cover"
                />
              ))}
            </Reveal>
          </Container>
        </Section>
      ) : null}

      {/* What the panel covered, or the recap's closing takeaway: its own
          band after the gallery, so the sign-off follows the pictures of the
          day. An event with no gallery (the 2017 webinar) still reads the
          same, with the block directly after its speakers. */}
      {event.bodyAfterSpeakers?.length ? (
        <Section surface="subtle" bordered spacing="tight">
          <Container>
            <div className="flex flex-col gap-5">
              <EventBlocks blocks={event.bodyAfterSpeakers} closing />
            </div>
          </Container>
        </Section>
      ) : null}

      {/* The deck, in its own band. Embedded at the slides' own 4:3 on the
          reading measure, rather than at the source's 300px square, with a
          link out beneath for anyone the frame fails. */}
      {event.deck ? (
        <Section bordered spacing="tight">
          <Container>
            <SectionHeading title={event.deck.title} className="mb-8" />
            <div className="anim-rise mx-auto flex max-w-4xl flex-col gap-4">
              <EmbedGate
                src={event.deck.href}
                title={event.deck.title}
                {...embeds.slideShare}
                className="aspect-[4/3]"
              />
              <p>
                <a
                  href={event.deck.page ?? event.deck.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Open the presentation on SlideShare
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </Container>
        </Section>
      ) : null}

      {event.reportBand && reportHref ? (
        <ReportBand report={event.reportBand} href={reportHref} />
      ) : null}

      {event.clientStory ? (
        <ClientStoryBand clientStory={event.clientStory} project={project} />
      ) : null}
    </main>
  );
}
