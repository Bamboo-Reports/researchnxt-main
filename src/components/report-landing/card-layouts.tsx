import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ReportCard } from "@/components/report-card";
import { ReportCardGrid } from "@/components/report-card-grid";
import { ReportCardRail } from "@/components/report-card-rail";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ReportCardItem } from "@/content/resources";
import { delay, step } from "@/lib/motion";

/**
 * One card presented as a spotlight: the band heading beside the artwork, in
 * the grammar the launch-event and success-story bands use. A lone card in a
 * grid or rail reads as a starved carousel, so both the quick-reads and the
 * experts bands fall back to this when they hold a single item.
 */
export function CardSpotlight({
  heading,
  item,
  linkLabel,
}: {
  heading: string;
  item: ReportCardItem;
  linkLabel: string;
}) {
  /* When the artwork is the whole link, it must carry the accessible name;
     beside the plain figure it stays decorative. */
  const image = (linked: boolean) => (
    <Image
      src={item.image ?? "/resource-placeholder.svg"}
      alt={linked ? item.title : ""}
      width={1280}
      height={720}
      sizes="(min-width: 1024px) 32rem, 100vw"
      className="aspect-video w-full object-cover"
    />
  );

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="anim-rise flex flex-col gap-5">
        <SectionHeading title={heading} />
        <p className="max-w-[26ch] text-title font-display-soft text-ink">
          {item.title}
        </p>
        {item.href ? (
          <div className="pt-1">
            <Button href={item.href} variant="secondary">
              {linkLabel}
            </Button>
          </div>
        ) : null}
      </div>

      {item.href ? (
        <Link
          href={item.href}
          className="anim-rise group block overflow-hidden rounded-lg border border-line transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:border-accent"
          style={delay(120)}
        >
          {image(true)}
        </Link>
      ) : (
        <div
          className="anim-rise overflow-hidden rounded-lg border border-line"
          style={delay(120)}
        >
          {image(false)}
        </div>
      )}
    </div>
  );
}

/**
 * Cards sized to their count, shared by the quick-reads band and the
 * single-group experts band. A pair sits centred at half width, exactly
 * three fill the one grid row, and anything more scrolls as a single-row
 * rail rather than stacking into a taller and taller band; the rail
 * centres and drops its arrows whenever everything fits. The single-card
 * case is CardSpotlight, handled by the caller because it restructures
 * the whole band.
 */
export function CardCountLayout({
  items,
  label,
}: {
  items: ReportCardItem[];
  label: string;
}) {
  if (items.length === 2) {
    return (
      <Reveal className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-2">
        {items.map((item, index) => (
          <ReportCard key={item.title} item={item} style={step(index)} />
        ))}
      </Reveal>
    );
  }
  if (items.length === 3) {
    return <ReportCardGrid items={items} />;
  }
  return <ReportCardRail items={items} label={label} />;
}
