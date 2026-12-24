import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icon";
import type { Event as EventRecord } from "@/content/events";
import { getExpertInterview, interviewHref } from "@/content/experts-view";
import { step } from "@/lib/motion";

/**
 * A speaker's initials, for the disc that stands in where a source page
 * published no portrait. Honorifics are dropped so "Dr Ulrich Spiesshofer"
 * reads US rather than DU.
 */
const HONORIFICS = new Set([
  "dr",
  "dr.",
  "mr",
  "mr.",
  "ms",
  "ms.",
  "mrs",
  "mrs.",
  "prof",
  "prof.",
]);

function initials(name: string) {
  const words = name
    .split(/\s+/)
    .filter((word) => word && !HONORIFICS.has(word.toLowerCase()));
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1][0] ?? "") : "";
  return (first + last).toUpperCase();
}

type Speaker = NonNullable<EventRecord["speakers"]>[number];
type SpeakerGroup = { title?: string; items: Speaker[] };

/** The name, carrying the LinkedIn profile where the event sets one, as
    every speaker variant renders it. */
function SpeakerNameLink({ speaker }: { speaker: Speaker }) {
  if (!speaker.linkedIn) {
    return (
      <span className="text-base font-semibold text-ink">{speaker.name}</span>
    );
  }
  return (
    <a
      href={speaker.linkedIn}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-2 text-base font-semibold text-ink transition-colors duration-200 [transition-timing-function:var(--ease-out-quart)] hover:text-accent"
    >
      {speaker.name}
      <SocialIcon
        label="LinkedIn"
        className="size-3.5 shrink-0 opacity-70 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="sr-only">on LinkedIn (opens in a new tab)</span>
    </a>
  );
}

/** The way through to a speaker's published interview, where one exists. */
function SpeakerInterviewLink({
  project,
  speaker,
}: {
  project: string;
  speaker: Speaker;
}) {
  const interview = speaker.interview
    ? getExpertInterview(project, speaker.interview)
    : undefined;
  if (!interview) return null;
  return (
    <Link
      href={interviewHref(interview)}
      className="mt-1 self-start text-sm font-semibold text-accent hover:text-accent-hover"
    >
      Read the interview
    </Link>
  );
}

/** Group subheading, shared by every speaker variant. */
function SpeakerGroupTitle({ title }: { title?: string }) {
  if (!title) return null;
  return (
    <h3 className="mb-6 text-headline font-display-soft text-ink">{title}</h3>
  );
}

/** The speaker cards: each on a white bordered tile, three across, the
    panel as a plate of cards. Chosen from a four-way variant review. */
function SpeakersTiles({
  groups,
  project,
}: {
  groups: SpeakerGroup[];
  project: string;
}) {
  return (
    <>
      {groups.map((group, groupIndex) => (
        <div
          key={group.title ?? "all"}
          className={groupIndex > 0 ? "mt-12" : undefined}
        >
          <SpeakerGroupTitle title={group.title} />
          <Reveal
            as="ul"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {group.items.map((speaker, index) => (
              <li
                key={speaker.name}
                style={step(index)}
                className="flex items-start gap-4 rounded-md border border-line bg-surface p-5"
              >
                {speaker.image ? (
                  <Image
                    src={speaker.image}
                    alt=""
                    width={112}
                    height={112}
                    loading="lazy"
                    sizes="56px"
                    className="size-14 shrink-0 rounded-full border border-line object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center rounded-full border border-line bg-surface-muted text-sm font-semibold text-ink-muted"
                  >
                    {initials(speaker.name)}
                  </span>
                )}
                <span className="flex min-w-0 flex-col gap-0.5">
                  <SpeakerNameLink speaker={speaker} />
                  <span className="text-sm leading-relaxed text-ink-soft">
                    {speaker.role}
                  </span>
                  {speaker.company ? (
                    <span className="text-sm font-semibold leading-relaxed text-ink-muted">
                      {speaker.company}
                    </span>
                  ) : null}
                  <SpeakerInterviewLink project={project} speaker={speaker} />
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      ))}
    </>
  );
}

/**
 * Speakers under the headings the source files them under, in the order those
 * headings first appear. An event that groups nobody comes back as a single
 * untitled set, which renders exactly as it did before grouping existed.
 */
function groupSpeakers(speakers: Speaker[]) {
  const groups: SpeakerGroup[] = [];
  for (const speaker of speakers) {
    const last = groups[groups.length - 1];
    if (last && last.title === speaker.group) {
      last.items.push(speaker);
    } else {
      groups.push({ title: speaker.group, items: [speaker] });
    }
  }
  return groups;
}

export function SpeakersBand({
  speakers,
  project,
}: {
  speakers: Speaker[];
  project: string;
}) {
  return (
    <Section surface="subtle" bordered spacing="tight">
      <Container>
        <SectionHeading title="Who spoke" className="mb-10" />
        <SpeakersTiles groups={groupSpeakers(speakers)} project={project} />
      </Container>
    </Section>
  );
}
