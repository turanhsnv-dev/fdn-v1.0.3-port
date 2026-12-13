import type { Still, VideoSource } from "@/content/types";

export type VideoAspect = "9:16" | "16:9";

/** One piece of a mono credit line, already in the visitor's language. */
export interface MetaPart {
  text: string;
  /** Foreign words and brand names: keeps Azerbaijani casing (i → İ) off them. */
  lang?: "en";
  /** Leave as typed (e.g. an @handle) even inside an uppercase slate. */
  keepCase?: boolean;
  /** Joins this part to the previous one instead of the line's separator. */
  joiner?: string;
}

/**
 * A film as the shared card, rail and lightbox see it: every string is
 * resolved on the server, so client components never touch the content files.
 */
export interface VideoEntry {
  id: string;
  /** Slate number, e.g. "02". */
  number: string;
  title: string;
  /** Brand or artist, shown above the title in the lightbox. */
  byline: MetaPart | null;
  /** Credit line under the title: category · year · role. */
  meta: MetaPart[];
  /** Film slate on the lightbox plate: REEL 02 — ƏTİR — 00:30. */
  slate: MetaPart[];
  aspect: VideoAspect;
  /** "0:30" */
  duration: string;
  poster: Still;
  preview?: string;
  source: VideoSource;
  credits: { label: string; value: string }[];
}

export interface VideoLabels {
  play: string;
  close: string;
  previous: string;
  next: string;
  comingSoon: string;
  watchOnInstagram: string;
}
