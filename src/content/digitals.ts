import type { L, Still } from "./types";
import { photo } from "./photos";

/**
 * Digitals — the unretouched "contact sheet" agencies ask for.
 *
 * Going live = editing this file only: replace each frame's `media` with
 * `{ kind: "image", src, alt: { az, en }, width, height }` (3:4 portrait crops)
 * and set `updated` to the month the digitals were shot.
 */

export interface DigitalFrame {
  /** Contact-sheet frame number, e.g. "1A". */
  id: string;
  /** Shot type: headshot, profile… */
  label: L;
  media: Still;
}

export interface DigitalsContent {
  /** One word in *asterisks* is set in italic. */
  title: L;
  intro: L;
  /** Facts printed in the header slate, before the date. */
  traits: readonly L[];
  updatedLabel: L;
  /** ISO year-month the digitals were taken. */
  updated: string;
  /** Accessible name of a frame button; the shot type is appended. */
  openFrame: L;
  /** Accessible name of the gallery dialog. */
  galleryTitle: L;
  /** Exactly five frames; the first one (headshot) leads on mobile. */
  frames: readonly DigitalFrame[];
}

export const digitals: DigitalsContent = {
  title: { az: "Rötuşsuz *kadrlar*", en: "*Digitals*" },
  intro: {
    az: "Kastinq və agentliklər üçün: gündüz işığında, filtrsiz və rötuşsuz çəkilmiş kadrlar.",
    en: "For casting directors and agencies: shot in daylight, with no filters and no retouching.",
  },
  traits: [
    { az: "Filtrsiz", en: "Unretouched" },
    { az: "təbii işıq", en: "natural light" },
  ],
  updatedLabel: { az: "Yenilənib", en: "Updated" },
  updated: "2026-12", // PLACEHOLDER — month of the real digitals shoot
  openFrame: { az: "Kadrı böyüt", en: "Enlarge frame" },
  galleryTitle: { az: "Rötuşsuz kadrlar", en: "Digitals" },

  // PLACEHOLDER — flat plates until the real digitals are shot.
  frames: [
    {
      id: "1A",
      label: { az: "Portret", en: "Headshot" },
      media: photo(11, "50% 25%"),
    },
    {
      id: "2A",
      label: { az: "Profil", en: "Profile" },
      media: photo(8, "50% 25%"),
    },
    {
      id: "3A",
      label: { az: "Yarımprofil", en: "Three-quarter" },
      media: photo(2, "50% 25%"),
    },
    {
      id: "4A",
      label: { az: "Tam boy", en: "Full length" },
      media: photo(6, "50% 25%"),
    },
    {
      id: "5A",
      label: { az: "Təbəssüm", en: "Smile" },
      media: photo(14, "50% 25%"),
    },
  ],
};
