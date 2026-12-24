import { eventHref, getEvent } from "@/content/events";
import { getExpertInterview, interviewHref } from "@/content/experts-view";
import {
  getSuccessStory,
  successStoryHref,
} from "@/content/success-stories";
import type { ReportCardItem } from "./types";

/**
 * A card for one published interview, so a landing's expert-insights groups
 * name people rather than restating titles and thumbnails that already live
 * in the experts-view registry. A typo in a slug fails the build rather than
 * rendering a card that goes nowhere.
 */
export function interviewCard(project: string, person: string): ReportCardItem {
  const interview = getExpertInterview(project, person);
  if (!interview) {
    throw new Error(`Unknown interview: ${project}/${person}`);
  }
  return {
    title: interview.title,
    href: interviewHref(interview),
    image: interview.thumbnail,
  };
}

/**
 * A card for one published event, so a landing's launch band names the event
 * rather than restating a title, a URL and artwork that already live in the
 * events registry. A typo in a slug fails the build.
 */
export function eventCard(project: string, slug: string): ReportCardItem {
  const event = getEvent(project, slug);
  if (!event) {
    throw new Error(`Unknown event: ${project}/${slug}`);
  }
  return {
    title: event.title,
    href: eventHref(event),
    image: event.image,
  };
}

/**
 * A card for one published success story, for a landing whose source page
 * carries a "Client Testimonial" band with a link through to the full case
 * study. Resolved from the success stories registry for the same reason
 * `eventCard` resolves events.
 */
export function successStoryCard(
  project: string,
  slug: string,
  image?: string,
): ReportCardItem {
  const story = getSuccessStory(project, slug);
  if (!story) {
    throw new Error(`Unknown success story: ${project}/${slug}`);
  }
  return {
    title: story.title,
    href: successStoryHref(story),
    /* The story's own image is the testimonial card, which the landing already
       runs as a voice card, so a landing may pass its own artwork instead. */
    image: image ?? story.image,
  };
}
