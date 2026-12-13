import { ui } from "./site";
import type { Category, L, Still } from "./types";

/**
 * The cover (hero): the first screen of the site.
 * Going live = editing this file only. Role, city and country shown on the
 * cover come from `site.ts`; the field names come from `categoryLabels`.
 */

export interface HeroContent {
  /**
   * Cover photo: `{ kind: "image", src, alt: { az, en }, width, height, focal }`.
   *
   * On large screens it fills the right 70% of the cover and a dark gradient
   * runs over its left edge, so a portrait with the subject in the middle of
   * the frame works best. On phones it is cropped to a squarer frame above the
   * text. `focal` (CSS `object-position`) keeps the face in view in both crops.
   * Use the largest original available — it is shown up to ~1400px wide.
   */
  cover: Still;
  /** Headline, one string per line. A closing full stop is set in the accent colour. */
  headline: { az: readonly string[]; en: readonly string[] };
  /** One sentence under the headline. */
  subline: L;
  /** Solid pill: the one-tap way to get in touch. */
  primaryCta: { label: L; href: `#${string}` };
  /** Text link with the play dot. The length shown beside it comes from `work.reel`. */
  reelCta: { label: L; href: `#${string}` };
  /** Fields listed along the bottom edge of the cover on large screens. */
  fields: readonly Category[];
}

export const hero: HeroContent = {
  cover: {
    kind: "image",
    src: "/media/fidan-4k.jpeg",
    alt: { az: "Fidan — portret", en: "Portrait of Fidan" },
    width: 2720,
    height: 1530,
    focal: "70% 0%",
  },
  // PLACEHOLDER copy — to be proofread / rewritten by the owner.
  headline: {
    az: ["Yaddaqalan", "təsir."],
    en: ["A presence", "that stays."],
  },
  subline: {
    az: "Kampaniya çəkilişlərindən ekrana qədər — hər hekayəyə can verir.",
    en: "From campaign sets to the screen — bringing every story to life.",
  },
  primaryCta: { label: ui.bookLong, href: "#contact" },
  reelCta: {
    label: { az: "Showreel-ə bax", en: "Watch the showreel" },
    href: "#reel",
  },
  fields: ["commercial", "campaign", "content", "lifestyle"],
};
