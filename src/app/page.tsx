import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TrustedLogos } from "@/components/home/trusted-logos";
import { ExternalIcon, NavLink } from "@/components/layout/nav-link";
import { CardRail } from "@/components/report-card-rail";
import { ResourceCard } from "@/components/resource-card";
import { Button, TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { resourcesNav } from "@/config/nav";
import {
  differentiators,
  engagementSteps,
  featuredInterviews,
  featuredReports,
  hero,
  heroSolutions,
  homeBands,
  whatWeDo,
} from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [reportsLink, interviewsLink] = resourcesNav;

  return (
    <main id="main">
      {/* Promise beside the user-supplied office photograph, composed the way
          the Bamboo Reports home hero is: copy left-aligned to the page grid,
          people on the right. From `lg` the photo fills the band and its bare
          wall carries the copy under a dark veil; below that the copy would
          land on the people, so the photo sits under it instead. Dark and
          deliberately static, both on user direction. */}
      <Section
        spacing="none"
        className="on-dark relative overflow-hidden bg-ink text-white"
      >
        {/* Static from `lg`, so the photo is sized by the whole band and runs
            on under the solutions row. */}
        <div className="relative lg:static">
          <div
            aria-hidden="true"
            className="hero-photo pointer-events-none absolute inset-x-0 bottom-0 h-72 sm:h-96 lg:inset-0 lg:h-auto"
          >
            <Image
              src="/hero-office-wide.webp"
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 100vw, 140vw"
              className="object-cover object-right lg:object-[64%_100%] xl:object-bottom"
            />
          </div>
          <Container className="relative pt-14 pb-64 sm:pt-24 sm:pb-88 lg:pt-32 lg:pb-12">
            <div className="max-w-2xl">
              <h1 className="text-balance text-display-sm font-display text-white">
                {hero.headline}{" "}
                <span className="block text-accent-on-dark">{hero.headlineAccent}</span>
              </h1>

              <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/90 lg:max-w-[40ch] xl:max-w-[52ch]">
                {hero.lede}
              </p>

              <div className="mt-7">
                <Button href={hero.cta.href} size="lg" className="group">
                  {hero.cta.label}
                  <TrailingArrow />
                </Button>
              </div>
            </div>
          </Container>
        </div>

        {/* The solutions row, after the capabilities row on the Bamboo Reports
            hero. From `lg` it sits on the photo itself, over the dark fade in
            `.hero-photo`; below that, a plain strip keeps it off the people. */}
        <nav
          aria-label={heroSolutions.label}
          className="relative border-t border-white/30 bg-ink lg:border-t-0 lg:bg-transparent"
        >
          <Container>
            <ul className="divide-y divide-white/30 md:grid md:grid-cols-3 md:divide-x md:divide-y-0 lg:border-t lg:border-white/30">
              {heroSolutions.items.map((item) => (
                <li key={item.href} className="group/item flex">
                  <NavLink
                    item={item}
                    withIcon={false}
                    className="group min-h-20 w-full justify-between gap-5 py-4 focus-visible:-outline-offset-2 md:min-h-28 md:px-6 md:py-5 md:group-first/item:pl-0 md:group-last/item:pr-0"
                  >
                    <span>
                      <span className="block text-base font-bold text-white transition-colors duration-200 group-hover:text-accent-on-dark">
                        {item.label}
                      </span>
                      {item.description ? (
                        <span className="mt-1 block text-sm leading-snug text-white/75">
                          {item.description}
                        </span>
                      ) : null}
                    </span>
                    {item.external ? (
                      <ExternalIcon className="size-5 text-white/75 transition-colors duration-200 group-hover:text-accent-on-dark" />
                    ) : (
                      <TrailingArrow className="size-5 text-white/75 group-hover:text-accent-on-dark" />
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      </Section>

      {/* Featured reports. Cards genuinely are the right affordance here: each
          item is a plate plus its caption, sized alike and scanned in parallel. */}
      <Section surface="subtle" bordered spacing="default">
        <Container>
          <div className="mb-8 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={homeBands.featuredReports.eyebrow}
              title={homeBands.featuredReports.title}
              lede={homeBands.featuredReports.lede}
            />
            <NavLink
              item={reportsLink}
              className="group min-h-11 shrink-0 self-start text-sm font-semibold text-accent hover:text-accent-hover md:self-auto"
            >
              {homeBands.featuredReports.cta}
              <TrailingArrow />
            </NavLink>
          </div>

          {/* A rail rather than a grid: four portrait covers stacked on a
              phone ran several screens tall before the next section. */}
          <CardRail
            label={homeBands.featuredReports.title}
            items={featuredReports.map((report) => ({
              key: report.href,
              node: <ResourceCard resource={report} withPlate portrait />,
            }))}
          />
        </Container>
      </Section>

      {/* Experts view shares the report-card system so both resource sections
          scan consistently, while the white band keeps them distinct. */}
      <Section surface="bright" bordered spacing="default">
        <Container>
          <div className="mb-8 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={homeBands.expertsView.eyebrow}
              title={homeBands.expertsView.title}
              lede={homeBands.expertsView.lede}
            />
            <NavLink
              item={interviewsLink}
              className="group min-h-11 shrink-0 self-start text-sm font-semibold text-accent hover:text-accent-hover md:self-auto"
            >
              {homeBands.expertsView.cta}
              <TrailingArrow />
            </NavLink>
          </div>

          {/* A scrolling rail rather than a fixed four: the latest buyers sit
              in view and the rest of the Buyer's perspective library is a
              swipe or an arrow away. */}
          <CardRail
            label={homeBands.expertsView.title}
            items={featuredInterviews.map((interview) => ({
              key: interview.href,
              node: <ResourceCard resource={interview} withPlate />,
            }))}
          />
        </Container>
      </Section>

      {/* What we do: the three solutions as stations on one rule, the joined
          timeline grammar the About page uses; the GCC Intelligence card
          goes out to Bamboo Reports, as the nav does. One column on phones,
          three across from md, so no card is ever left alone on a row. */}
      <Section surface="muted" bordered spacing="default">
        <Container>
          <SectionHeading
            eyebrow={whatWeDo.eyebrow}
            title={whatWeDo.title}
            className="mb-8 sm:mb-12"
          />
          <ul
            aria-label={whatWeDo.title}
            className="grid grid-cols-1 gap-y-10 sm:gap-y-12 md:grid-cols-3"
          >
            {whatWeDo.items.map((item) => (
                <li key={item.title} className="row-span-3 grid min-w-0 grid-rows-subgrid gap-y-4 border-t border-line pt-6 sm:row-span-4 sm:pr-8 lg:pr-10">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-6 self-start rounded-[1px] bg-signal"
                  />
                  <h3 className="whitespace-pre-line text-title font-display-soft">
                    {item.title}
                  </h3>
                  <p className="hidden text-sm leading-relaxed text-ink-soft sm:block">
                    {item.description}
                  </p>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 min-w-0 items-center gap-2 self-start text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      <span className="min-w-0">{homeBands.bambooCta}</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                      <TrailingArrow />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="group inline-flex min-h-11 min-w-0 items-center gap-2 self-start text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      {homeBands.exploreCta}
                      <span className="sr-only"> {item.title}</span>
                      <TrailingArrow />
                    </Link>
                  )}
                </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Stepped journey: descending stages on desktop, stacked on mobile. */}
      <Section surface="bright" bordered spacing="default">
        <Container>
          <SectionHeading
            eyebrow={engagementSteps.eyebrow}
            title={engagementSteps.title}
            className="max-w-3xl"
          />
          <ol aria-label="Engagement stages" className="mt-8 grid gap-y-8 sm:mt-14 lg:grid-cols-4 lg:gap-y-0">
            {engagementSteps.steps.map((stage, index) => (
              <li
                key={stage.name}
                className={`relative border-t border-accent pt-6 lg:pr-8 ${["lg:mt-0", "lg:mt-14", "lg:mt-28", "lg:mt-42"][index]}`}
              >
                {index > 0 && <span aria-hidden="true" className="absolute -top-14 left-0 hidden h-14 w-px bg-accent lg:block" />}
                <p className="text-sm font-semibold tabular-nums text-accent">Step {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-headline font-display-soft">{stage.name}</h3>
                <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-ink-soft">{stage.description}</p>
                <p className="mt-6 text-sm font-semibold text-accent"><span className="sr-only">Outcome: </span>{stage.outcome}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Experience leads: the selected blue statement with open reasons. */}
      <Section surface="bright" bordered spacing="default">
        <Container>
          <SectionHeading
            eyebrow={differentiators.eyebrow}
            title={differentiators.title}
          />
          <div className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
            <div className="flex flex-col justify-center bg-accent px-8 py-12 text-white sm:px-12 sm:py-16 lg:rounded-tr-[6rem]">
              <h3 className="font-display">
                <span className="block text-[6rem] leading-none tracking-[-0.04em]">7+</span>
                <span className="mt-4 block text-headline">years of experience</span>
              </h3>
              <p className="mt-6 max-w-[36ch] text-lg leading-relaxed">{differentiators.items[0].description}</p>
            </div>
            <ul className="flex flex-col justify-center gap-8 sm:gap-10">
              {differentiators.items.slice(1).map((item) => (
                <li key={item.title}>
                  <h3 className="text-title font-display-soft">{item.title}</h3>
                  <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-ink-soft">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Customer marks borrowed from the Bamboo Reports platform treatment,
          adapted to this site's measured section-heading system. */}
      <Section bordered spacing="default">
        <Container>
          <SectionHeading
            eyebrow={homeBands.trustedBy.eyebrow}
            title={homeBands.trustedBy.title}
            lede={homeBands.trustedBy.lede}
            className="mb-8 max-w-3xl sm:mb-12"
          />
          <TrustedLogos />
        </Container>
      </Section>
    </main>
  );
}
