import Image from "next/image";
import { Emphasised } from "@/components/ui/emphasis";
import type { Event as EventRecord } from "@/content/events";

/** One block of a write-up: a paragraph, a list, a heading or a photograph. */
type EventBlock = NonNullable<EventRecord["body"]>[number];

/**
 * An event's write-up. `closing` is the band after the speakers and gallery,
 * where a heading opens the band rather than a passage inside it and a
 * photograph runs at the full width. The caller owns the wrapping column.
 */
export function EventBlocks({
  blocks,
  headingAs: Heading = "h2",
  closing = false,
}: {
  blocks: EventBlock[];
  headingAs?: "h2" | "h3";
  closing?: boolean;
}) {
  return blocks.map((block) => {
    if (typeof block === "string") {
      return (
        <p key={block} className="text-base leading-relaxed text-ink-soft">
          <Emphasised text={block} />
        </p>
      );
    }

    if ("heading" in block) {
      return (
        <Heading
          key={block.heading}
          className={
            closing
              ? "text-headline font-display-soft text-ink"
              : "mt-4 text-title font-display-soft text-ink"
          }
        >
          {block.heading}
        </Heading>
      );
    }

    if ("image" in block) {
      return closing ? (
        <Image
          key={block.image}
          src={block.image}
          alt={block.alt}
          width={1280}
          height={720}
          loading="lazy"
          className="w-full rounded-lg border border-line object-cover"
        />
      ) : (
        <Image
          key={block.image}
          src={block.image}
          alt={block.alt}
          width={2048}
          height={1152}
          loading="lazy"
          sizes="(min-width: 1024px) 34rem, (min-width: 640px) 60vw, 100vw"
          className="my-2 aspect-video w-full rounded-md border border-line object-cover"
        />
      );
    }

    return (
      <ul key={block.list.join("")} className="flex flex-col gap-3">
        {block.list.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-base leading-relaxed text-ink-soft"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 h-1 w-3 shrink-0 rounded-[1px] bg-signal"
            />
            <span>
              <Emphasised text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  });
}
