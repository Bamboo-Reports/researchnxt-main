import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { Pagination } from "@/components/pagination";
import { TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { eventHref, events, eventsLibrary } from "@/content/events";
import { createLibraryPager, type LibraryPageProps } from "@/lib/library-pager";
import { step } from "@/lib/motion";

/**
 * Events library: launches, roundtables and engagements, newest first, in the
 * same card grammar as the insights and experts-view libraries, paginated the
 * way insights pages.
 */

const pager = createLibraryPager({
  path: "/resources/events",
  items: events,
  perPage: 6,
  title: eventsLibrary.title,
  description: eventsLibrary.lede,
});

export function generateMetadata({ searchParams }: LibraryPageProps) {
  return pager.metadata(searchParams);
}

export default async function EventsPage({ searchParams }: LibraryPageProps) {
  const { current, items: page } = await pager.resolve(searchParams);

  return (
    <main id="main">
      <PageHero
        eyebrow="Resources"
        title={eventsLibrary.title}
        lede={eventsLibrary.lede}
        backgroundImage="/hero-backgrounds/events.webp"
      />

      <Section spacing="default">
        <Container>
          {page.length === 0 ? (
            <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
              {eventsLibrary.empty}
            </p>
          ) : null}
          {/* Keyed on the page so the stagger replays when the set changes. */}
          <Reveal
            key={current}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {page.map((event, index) => (
              <Link
                key={`${event.project}/${event.slug}`}
                href={eventHref(event)}
                className="group flex flex-col gap-4 border-t border-line pt-4 transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
                style={step(index)}
              >
                <Image
                  src={event.image}
                  alt=""
                  width={1280}
                  height={720}
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 100vw"
                  className="mt-1 aspect-video w-full rounded-md object-cover"
                />
                <h2 className="clamp-3 text-base font-semibold transition-colors duration-200 group-hover:text-accent">
                  {event.title}
                </h2>
                <p className="clamp-3 text-sm leading-relaxed text-ink-soft">
                  {event.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-accent">
                  {eventsLibrary.cardCta}
                  <TrailingArrow />
                </span>
              </Link>
            ))}
          </Reveal>

          <Pagination
            label="Events pages"
            current={current}
            totalPages={pager.totalPages}
            href={pager.href}
          />
        </Container>
      </Section>
    </main>
  );
}
