import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Emphasised } from "@/components/ui/emphasis";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ReportLanding } from "@/content/resources";
import { delay } from "@/lib/motion";

/**
 * What the source landing points at in a band of its own: a launch event, a
 * client success story. A single card apiece rather than a rail, since each
 * band reads as a pointer rather than as another library.
 */
export function SpotlightBand({
  spotlight,
  bandIndex,
}: {
  spotlight: NonNullable<ReportLanding["spotlights"]>[number];
  bandIndex: number;
}) {
  if (!spotlight.card.href) return null;

  return (
    <Section bordered spacing="tight">
      <Container>
        {/* Image-and-text bands zigzag so consecutive spotlights do not read
            as one column. A facts band does not alternate: its copy, artwork
            and action stay left, the facts right, as the source sets them. */}
        <div
          className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
            bandIndex % 2 === 1 && !spotlight.facts?.length
              ? "lg:[&>*:first-child]:order-last"
              : ""
          }`}
        >
          <div className="anim-rise flex flex-col gap-5">
            <SectionHeading title={spotlight.title} />
            {spotlight.description ? (
              <p className="max-w-[52ch] text-base leading-relaxed text-ink-soft">
                <Emphasised text={spotlight.description} />
              </p>
            ) : null}
            {/* With the facts holding the right column, the card's artwork
                moves up here, above its own action. */}
            {spotlight.facts?.length && spotlight.card.image ? (
              <Link
                href={spotlight.card.href}
                className="group block max-w-[32rem] overflow-hidden rounded-lg border border-line transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
              >
                <Image
                  src={spotlight.card.image}
                  alt={spotlight.card.title}
                  width={1024}
                  height={576}
                  sizes="(min-width: 1024px) 32rem, 100vw"
                  className="aspect-video w-full object-cover"
                />
              </Link>
            ) : null}
            <div className="pt-1">
              <Button href={spotlight.card.href} variant="secondary">
                {spotlight.linkLabel}
              </Button>
            </div>
          </div>

          {spotlight.facts?.length ? (
            /* The programme facts beside the copy instead of the card's
               image, as the AI-led microsite sets them beside its client
               testimonial. The button carries the link. */
            <dl
              className="anim-rise grid gap-x-8 gap-y-5 sm:grid-cols-2"
              style={delay(120)}
            >
              {spotlight.facts.map((fact) => (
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
          ) : (
            <Link
              href={spotlight.card.href}
              className="anim-rise group block overflow-hidden rounded-lg border border-line transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
              style={delay(120)}
            >
              {spotlight.card.image ? (
                <Image
                  src={spotlight.card.image}
                  alt={spotlight.card.title}
                  width={1280}
                  height={720}
                  sizes="(min-width: 1024px) 32rem, 100vw"
                  className="aspect-video w-full object-cover"
                />
              ) : null}
            </Link>
          )}
        </div>
      </Container>
    </Section>
  );
}
