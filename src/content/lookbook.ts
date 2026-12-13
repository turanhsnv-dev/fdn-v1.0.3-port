import type { Aspect, Category, L, Still } from "./types";
import { photo } from "./photos";

/**
 * Lookbook — the photo portfolio.
 *
 * Going live = editing this file only:
 *  1. Put the photo under /public/media/lookbook/ and replace the frame's
 *     `media` with `{ kind: "image", src, alt: { az, en }, width, height }`.
 *  2. Set `aspect` to the ratio the photo should be cropped to.
 *  3. Fill in `credit` with the real photographer / stylist.
 * Keep the set between 8 and 18 frames. The first eight are composed into the
 * three desktop spreads (in this order); any others appear in the gallery.
 */

export interface LookbookCredit {
  photographer?: string;
  /** Stylist or styling team. */
  stylist?: string;
}

export interface LookbookFrame {
  id: string;
  media: Still;
  aspect: Aspect;
  category: Category;
  credit?: LookbookCredit;
}

export interface LookbookContent {
  /** One word in *asterisks* is set in italic. */
  title: L;
  lede: L;
  /** Unit after the frame count: "08 kadr". */
  frameUnit: L;
  categoryUnit: L;
  /** Mobile control that opens the full gallery; the count is appended. */
  viewAll: L;
  /** Accessible name of a frame button; the frame number is appended. */
  openFrame: L;
  /** Accessible name of the gallery dialog. */
  galleryTitle: L;
  creditLabels: { photographer: L; stylist: L };
  frames: readonly LookbookFrame[];
}

export const lookbook: LookbookContent = {
  title: { az: "Foto *portfolio*", en: "Photo *portfolio*" },
  lede: {
    az: "Kampaniya və həyat tərzi çəkilişlərindən seçilmiş kadrlar.",
    en: "Selected frames from campaign and lifestyle shoots.",
  },
  frameUnit: { az: "kadr", en: "frames" },
  categoryUnit: { az: "istiqamət", en: "categories" },
  viewAll: { az: "Hamısına bax", en: "View all" },
  openFrame: { az: "Kadrı böyüt", en: "Enlarge frame" },
  galleryTitle: { az: "Foto portfolio", en: "Photo portfolio" },
  creditLabels: {
    photographer: { az: "Foto", en: "Photo" },
    stylist: { az: "Stil", en: "Styling" },
  },

  // PLACEHOLDER — all eight frames are abstract plates until real photos arrive.
  frames: [
    // Spread A
    {
      id: "frame-01",
      media: photo(3, "50% 30%"),
      aspect: "4:5",
      category: "commercial",
      credit: {}, // PLACEHOLDER — e.g. { photographer: "Ad Soyad", stylist: "Ad Soyad" }
    },
    {
      id: "frame-02",
      media: photo(14, "50% 30%"),
      aspect: "1:1",
      category: "lifestyle",
    },
    // Spread B
    {
      id: "frame-03",
      media: photo(4, "50% 15%"),
      aspect: "16:9",
      category: "lifestyle",
    },
    {
      id: "frame-04",
      media: photo(12, "50% 30%"),
      aspect: "3:4",
      category: "campaign",
    },
    {
      id: "frame-05",
      media: photo(5, "50% 30%"),
      aspect: "4:5",
      category: "lifestyle",
    },
    // Spread C
    {
      id: "frame-06",
      media: photo(13, "50% 30%"),
      aspect: "3:4",
      category: "commercial",
    },
    {
      id: "frame-07",
      media: photo(9, "50% 30%"),
      aspect: "3:4",
      category: "lifestyle",
    },
    {
      id: "frame-08",
      media: photo(6, "50% 30%"),
      aspect: "3:4",
      category: "campaign",
    },
  ],
};
