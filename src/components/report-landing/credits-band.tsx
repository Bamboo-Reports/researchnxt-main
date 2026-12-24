import Image from "next/image";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { ReportLanding } from "@/content/resources";

/** Sponsor and research partner marks, closing the page. */
export function CreditsBand({
  credits,
}: {
  credits: NonNullable<ReportLanding["credits"]>;
}) {
  return (
    <Section bordered spacing="tight">
      <Container>
        {/* Two equal columns so the labels sit on one line and the marks
            on another. Marks are bounded on BOTH axes rather than scaled
            by height alone: the sponsor set runs from a 1.4:1 square to a
            5:1 wordmark, and matching only their heights made the wide
            ones twice the optical size of the tall ones. Capping height
            and width lands every mark inside the same box, so the
            sponsor and the research partner read as equals. */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-16">
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-semibold text-ink-muted">
              {credits.sponsor.label}
            </p>
            <span className="flex h-16 items-center">
              {credits.sponsor.logos ? (
                <span className="flex flex-wrap items-center justify-center gap-3">
                  {credits.sponsor.logos.map((sponsor, index) => (
                    <span
                      key={sponsor.name}
                      className="flex items-center gap-3"
                    >
                      {index > 0 ? (
                        <span
                          aria-hidden="true"
                          className="text-lg text-ink-muted"
                        >
                          +
                        </span>
                      ) : null}
                      <Image
                        src={sponsor.logo}
                        alt={sponsor.name}
                        width={180}
                        height={48}
                        unoptimized
                        /* Both paired marks are wordmark lockups, so they
                           share a cap height: equal height is equal text
                           size, and the wider lockup simply runs longer,
                           wrapping to its own line where the column is
                           narrow. The height must be definite, not a max:
                           these lazy images have no intrinsic size before
                           they load, and a 0x0 box never intersects the
                           viewport, so the load never fires. */
                        className="h-6 w-auto"
                      />
                    </span>
                  ))}
                </span>
              ) : credits.sponsor.logo ? (
                <Image
                  src={credits.sponsor.logo}
                  alt={credits.sponsor.name}
                  width={240}
                  height={168}
                  unoptimized
                  className="h-12 w-auto max-w-44 object-contain"
                />
              ) : null}
            </span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-semibold text-ink-muted">
              {credits.partnerLabel}
            </p>
            <span className="flex h-16 items-center">
              {/* The wordmark's default h-5 is the navbar's size; here it
                  sits beside a 48px sponsor mark and has to hold its
                  own. */}
              <Logo markClassName="h-7 w-auto" />
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
