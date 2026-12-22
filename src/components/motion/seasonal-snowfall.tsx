"use client";

import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

// Fetched only when it is about to render, so the library costs nothing
// outside the season.
const Snowfall = dynamic(() => import("react-snowfall"), { ssr: false });

// The season runs from 20 December to 31 December, both days included.
const SEASON_MONTH = 11; // December (Date months count from 0)
const SEASON_FIRST_DAY = 20;
const SEASON_LAST_DAY = 31;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function isSnowSeason(date: Date) {
  return (
    date.getMonth() === SEASON_MONTH &&
    date.getDate() >= SEASON_FIRST_DAY &&
    date.getDate() <= SEASON_LAST_DAY
  );
}

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(REDUCED_MOTION);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

const shouldSnow = () =>
  isSnowSeason(new Date()) && !window.matchMedia(REDUCED_MOTION).matches;

/**
 * Light snowfall over every page, shown only during the season above. The
 * date is read in the visitor's browser, so it switches on and off each year
 * by itself, with no deploy. The server always renders nothing, and visitors
 * who ask for reduced motion never get it. Matches bamboo-reports-web.
 */
export function SeasonalSnowfall() {
  const enabled = useSyncExternalStore(subscribe, shouldSnow, () => false);
  return enabled ? <SnowCanvas /> : null;
}

/**
 * Only ever mounted in the browser, so its initialisers may read the window.
 * The canvas is fixed to the viewport and ignores the pointer, so it never
 * blocks a click.
 */
function SnowCanvas() {
  // One flake per ~23,000 px² of screen: about 50 on a laptop, and the floor
  // of 20 on a phone, so small screens don't look three times as busy.
  const [flakeCount] = useState(() =>
    Math.min(
      50,
      Math.max(20, Math.round((window.innerWidth * window.innerHeight) / 23000)),
    ),
  );
  // A canvas cannot resolve var(), so the token is read once here.
  const [color] = useState(() =>
    getComputedStyle(document.documentElement)
      .getPropertyValue("--color-snow")
      .trim(),
  );

  return (
    <Snowfall
      color={color}
      opacity={[0.35, 0.8]}
      snowflakeCount={flakeCount}
      radius={[1, 3]}
      speed={[0.5, 1.5]}
      wind={[-0.5, 1]}
      style={{
        position: "fixed",
        inset: 0,
        // 100% of the fixed box stops short of the scrollbar; 100vw would
        // spread the canvas over it.
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: "var(--z-snow)",
      }}
    />
  );
}
