import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { RemixIcon } from "@/components/ui/remix-icon";
import { Section } from "@/components/ui/section";
import type { ReportLanding } from "@/content/resources";
import { step } from "@/lib/motion";

/** Official Remix icons for consulting, assessment and fee waivers. */
function OfferIcon({ name }: { name: "consulting" | "assessment" | "waiver" }) {
  const icons = { consulting: "team-line", assessment: "cloud-line", waiver: "coupon-line" } as const;
  return <RemixIcon name={icons[name]} className="size-9 text-accent" />;
}

/**
 * The sponsor's offer to readers, where the report carries one. The source
 * microsite ran this as a four-cell strip, sponsor first; here that becomes
 * the site's bento grammar: the sponsor on the accent feature tile with the
 * mark's white variant, and each promise on a quiet tile under a drawn line
 * icon.
 */
export function OfferBand({
  offer,
}: {
  offer: NonNullable<ReportLanding["offer"]>;
}) {
  return (
    <Section surface="subtle" bordered spacing="tight">
      <Container>
        <Reveal className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="flex min-h-44 flex-col justify-between gap-6 rounded-md bg-accent p-6 text-white sm:p-7"
            style={step(0)}
          >
            <p className="flex items-center gap-3 text-sm font-semibold text-white/85">
              <span
                aria-hidden="true"
                className="h-1 w-6 rounded-[1px] bg-white/60"
              />
              {offer.label}
            </p>
            {offer.logo ? (
              <Image
                src={offer.logo.src}
                alt={offer.logo.alt}
                width={240}
                height={76}
                unoptimized
                className="h-9 w-auto self-start"
              />
            ) : null}
          </div>

          {offer.items.map((item, index) => (
            <div
              key={item.text}
              className="flex min-h-44 flex-col justify-between gap-6 rounded-md border border-line bg-surface p-6 sm:p-7"
              style={step(index + 1)}
            >
              <OfferIcon name={item.icon} />
              <p className="text-base leading-snug font-semibold text-ink">
                {item.text}
              </p>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
