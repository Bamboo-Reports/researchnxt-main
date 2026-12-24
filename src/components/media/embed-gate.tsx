"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/**
 * A third-party frame that stays unloaded until the visitor asks for it.
 *
 * LinkedIn and SlideShare set cookies as soon as their frame loads, so nothing
 * is requested from them before the click, and the note says what the click
 * does. Recordings use `VideoEmbed`, which works the same way.
 */
export function EmbedGate({
  src,
  title,
  cta,
  note,
  poster,
  className,
}: {
  src: string;
  /** Names the frame for assistive tech. */
  title: string;
  cta: string;
  note: string;
  /** Path under /public. Without one the gate is a plain plate. */
  poster?: string;
  /** Sets the aspect ratio, shared by the gate and the frame. */
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The button is gone once pressed, so focus moves to what replaced it.
  useEffect(() => {
    if (loaded) frame.current?.focus();
  }, [loaded]);

  if (loaded) {
    return (
      <iframe
        ref={frame}
        src={src}
        title={title}
        allowFullScreen
        className={cn(
          "w-full rounded-lg border border-line bg-surface-muted",
          className,
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative flex w-full justify-center overflow-hidden rounded-lg border border-line bg-surface-muted",
        poster ? "items-end" : "items-center",
        className,
      )}
    >
      {poster ? (
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 48rem, 100vw"
          className="object-cover"
        />
      ) : null}
      {/* Over a poster the controls sit in a strip along the bottom, since the
          artwork carries its own title. */}
      <div
        className={cn(
          "relative flex flex-col items-center text-center",
          poster
            ? "on-dark w-full gap-2 bg-ink/85 p-3 text-xs text-white sm:flex-row sm:gap-5 sm:px-6 sm:py-4 sm:text-left sm:text-sm sm:leading-relaxed"
            : "gap-3 p-6 text-sm leading-relaxed text-ink-soft",
        )}
      >
        <Button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label={`${cta}: ${title}`}
          className="shrink-0"
        >
          {cta}
        </Button>
        <p className="max-w-[40ch]">{note}</p>
      </div>
    </div>
  );
}
