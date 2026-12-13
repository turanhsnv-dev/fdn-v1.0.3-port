import type { L } from "./types";

/**
 * The marquee band under the cover.
 * Until real, permission-confirmed brand names exist it lists the fields she
 * works in. Add names to `brands` and they take over automatically.
 */

export interface MarqueeBrand {
  /** Brand name exactly as the brand writes it. */
  name: string;
  /** Set to "en" for non-Azerbaijani names so they are upper-cased correctly. */
  lang?: "en";
}

export interface MarqueeContent {
  heading: {
    /** Shown while `brands` is empty. */
    fields: L;
    /** Shown once `brands` has entries. */
    brands: L;
  };
  fields: readonly L[];
  brands: readonly MarqueeBrand[];
}

export const marquee: MarqueeContent = {
  heading: {
    fields: { az: "Əməkdaşlıq sahələri", en: "Fields of work" },
    brands: { az: "Əməkdaşlıq etdiyi brendlər", en: "Brands worked with" },
  },
  fields: [
    { az: "Reklam çarxları", en: "Commercials" },
    { az: "Kampaniyalar", en: "Campaigns" },
    { az: "Fotosessiya", en: "Photo shoots" },
    { az: "Kontent", en: "Content" },
    { az: "Həyat tərzi", en: "Lifestyle" },
  ],
  // PLACEHOLDER — real brand names, only with the brand's permission,
  // e.g. { name: "Brend 01", lang: "en" }. Leave empty until then.
  brands: [],
};
