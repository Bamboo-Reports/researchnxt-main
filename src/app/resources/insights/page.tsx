import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Pagination } from "@/components/pagination";
import { Section } from "@/components/ui/section";
import { insightHref, insights, insightsLibrary } from "@/content/insights";
import { createLibraryPager, type LibraryPageProps } from "@/lib/library-pager";
import { step } from "@/lib/motion";

/**
 * Insights library: a paginated 3x2 grid of articles, shelved by programme and newest first within one, matching
 * the experts-view library. One flat list rather than sections, since the
 * articles are not grouped by anything yet; a filter or grouping band goes
 * here when they are.
 */

const pager = createLibraryPager({
  path: "/resources/insights",
  items: insights,
  perPage: 6,
  title: insightsLibrary.title,
  description: insightsLibrary.lede,
});

export function generateMetadata({ searchParams }: LibraryPageProps) {
  return pager.metadata(searchParams);
}

export default async function InsightsPage({ searchParams }: LibraryPageProps) {
  const { current, items: page } = await pager.resolve(searchParams);

  return (
    <main id="main">
      <PageHero
        eyebrow="Resources"
        title={insightsLibrary.title}
        lede={insightsLibrary.lede}
        backgroundImage="/hero-backgrounds/insights.webp"
      />

      <Section spacing="default">
        <Container>
          {page.length === 0 ? (
            <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
              {insightsLibrary.empty}
            </p>
          ) : null}
          {/* Keyed on the page so the stagger replays when the set changes. */}
          <Reveal
            key={current}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {page.map((insight, index) => (
              <Link
                key={insight.slug}
                href={insightHref(insight)}
                className="group flex flex-col gap-4 border-t border-line pt-4 transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
                style={step(index)}
              >
                <Image
                  src={insight.thumbnail}
                  alt=""
                  width={640}
                  height={360}
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 45vw, 100vw"
                  className="mt-1 aspect-video w-full rounded-md object-cover"
                />
                <h2 className="clamp-3 text-base font-semibold transition-colors duration-200 group-hover:text-accent">
                  {insight.title}
                </h2>
                <p className="clamp-3 text-sm leading-relaxed text-ink-soft">
                  {insight.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-accent">
                  {insightsLibrary.cardCta}
                  <TrailingArrow />
                </span>
              </Link>
            ))}
          </Reveal>

          <Pagination
            label="Insights pages"
            current={current}
            totalPages={pager.totalPages}
            href={pager.href}
          />
        </Container>
      </Section>
    </main>
  );
}
