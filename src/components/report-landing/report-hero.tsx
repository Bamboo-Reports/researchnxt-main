import Image from "next/image";
import { DownloadForm } from "@/components/forms/download-form";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getDownloadForm } from "@/content/download-forms";
import type { ReportLanding } from "@/content/resources";
import { delay } from "@/lib/motion";

/**
 * Hero. The cover carries the title, so the visible band is only the artifact
 * and the single action: the cover on the light brand wash, the form beside
 * it. The h1 stays for assistive tech and the document outline. Below `lg` the
 * hero is the form alone, on user direction, and the mockup moves down to open
 * the About band instead.
 *
 * The two columns are sized and centred as a pair rather than letting the
 * cover float in a 1fr column, which left a lot of dead width at desktop. The
 * form sets the band's height, so the padding stays tight around it.
 */
export function ReportHero({ report }: { report: ReportLanding }) {
  return (
    <Section spacing="none" className="hero-wash border-b border-line">
      <Container className="py-8 sm:py-10">
        {/* No breadcrumb here: the report landings read as microsites, and
            a trail crowds their cover-and-form hero. */}
        <h1 className="sr-only">{report.hero.title}</h1>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,24rem)_minmax(0,26rem)] lg:justify-center lg:gap-16">
          <div className="hidden flex-col justify-center lg:flex">
            {/* The tablet mockup set: every hero cover is the same 768x909
                frame, so the intrinsic ratio here matches the files. */}
            <Image
              src={report.hero.cover}
              alt={report.hero.coverAlt}
              width={768}
              height={909}
              priority
              className="anim-rise w-full"
            />
          </div>

          <div
            id="download"
            className="anim-rise scroll-mt-32"
            style={delay(160)}
          >
            <DownloadForm form={getDownloadForm(report.download.jotformId)} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
