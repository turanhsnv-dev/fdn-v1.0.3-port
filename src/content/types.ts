import type { Localized } from "@/i18n/config";

/** Localized string: `{ az: "…", en: "…" }`. */
export type L = Localized<string>;

/** What kind of work a film or photo belongs to. Deliberately broad. */
export type Category = "commercial" | "campaign" | "content" | "lifestyle";

/** Colour mood of an abstract placeholder plate (independent of the work's subject). */
export type PlateTone =
  | "amber"
  | "rose"
  | "slate"
  | "olive"
  | "neutral"
  | "darkroom"
  | "wall"
  | "raw";

export type Aspect = "9:16" | "16:9" | "4:5" | "3:4" | "1:1";

/**
 * Abstract art-directed plate shown until a real photo exists.
 * To go live, replace the object with an `ImageMedia` one.
 */
export interface PlaceholderMedia {
  kind: "placeholder";
  tone: PlateTone;
  /** Letterform cropped inside the plate, e.g. "F", "ə", "d". */
  glyph: string;
  /** Which of the preset crops (0–4) positions the letterform. */
  crop?: 0 | 1 | 2 | 3 | 4;
}

export interface ImageMedia {
  kind: "image";
  /** Path under `/public`, e.g. "/media/fidan-4k.jpeg". */
  src: string;
  alt: L;
  width: number;
  height: number;
  /** CSS `object-position`, e.g. "50% 20%" to keep the face in frame. */
  focal?: string;
}

/** A still frame: either a real image or its placeholder plate. */
export type Still = PlaceholderMedia | ImageMedia;

/** Where a full video plays from. `none` = no footage yet (placeholder). */
export type VideoSource =
  | { type: "none" }
  | { type: "file"; src: string }
  | { type: "youtube"; id: string }
  | { type: "vimeo"; id: string }
  | { type: "instagram"; url: string };

export interface Credit {
  label: L;
  value: string;
}

export const categoryLabels: Record<Category, L> = {
  commercial: { az: "Reklam", en: "Commercial" },
  campaign: { az: "Kampaniya", en: "Campaign" },
  content: { az: "Kontent", en: "Content" },
  lifestyle: { az: "Həyat tərzi", en: "Lifestyle" },
};
