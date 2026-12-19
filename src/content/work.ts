import type { Category, Credit, L, Still, VideoSource } from "./types";
import { photo } from "./photos";

/**
 * Showreel and commercial films (the "darkroom" act).
 *
 * Going live = editing this file only:
 *  – replace each `poster` placeholder with an `ImageMedia` object,
 *  – set `source` to the real film (`file`, `youtube`, `vimeo` or `instagram`),
 *  – optionally add `preview`: a short, muted, looping mp4 under `/public`.
 */

/** Fidan's films are all vertical; 16:9 stays supported for later TV / web work. */
export type VideoAspect = "9:16" | "16:9";

export interface Reel {
  title: L;
  year: number;
  durationSec: number;
  poster: Still;
  source: VideoSource;
}

export interface WorkItem {
  id: string;
  title: L;
  /** Client name as it should be credited, or `null` when it cannot be named. */
  brand: string | null;
  category: Category;
  year: number;
  /** Fidan's part in the film. */
  role: L;
  aspect: VideoAspect;
  durationSec: number;
  poster: Still;
  /** Muted loop shown on hover / when the card is centred, e.g. "/media/work-01-preview.mp4". */
  preview?: string;
  source: VideoSource;
  credits?: Credit[];
}

export interface WorkContent {
  /** One word in *asterisks* is set in italic. */
  title: L;
  lede: L;
  /** Unit after the derived film count: "06 İŞ · 2024—2026". */
  countUnit: L;
  reelAction: L;
  reelHint: L;
  filterLabel: L;
  filterAll: L;
  railLabel: L;
  outro: L;
  reel: Reel;
  works: WorkItem[];
}

/** Labels of the shared video lightbox (also used by the collaborations section). */
export const videoUi = {
  comingSoon: { az: "Film tezliklə", en: "Film coming soon" },
  watchOnInstagram: { az: "Instagram-da bax", en: "Watch on Instagram" },
  /** Film-slate prefix on a placeholder plate: "REEL 02 — REKLAM — 00:30". */
  slatePrefix: { az: "Reel", en: "Reel" },
} as const satisfies Record<string, L>;

const role = {
  lead: { az: "Baş rol", en: "Lead" },
  model: { az: "Model", en: "Model" },
  face: { az: "Brend siması", en: "Brand face" },
} as const satisfies Record<string, L>;

const credit = {
  director: { az: "Rejissor", en: "Director" },
  production: { az: "Prodakşn", en: "Production" },
  styling: { az: "Stilist", en: "Styling" },
} as const satisfies Record<string, L>;

export const work: WorkContent = {
  title: { az: "Reklam *çəkilişləri*", en: "Commercial *films*" },
  lede: {
    az: "Brendlər üçün çəkilmiş reklam çarxları və kampaniya filmləri.",
    en: "Ad films and campaign films made for brands.",
  },
  countUnit: { az: "iş", en: "films" },
  reelAction: { az: "Showreel-ə bax", en: "Play the showreel" },
  reelHint: { az: "Səsli bax", en: "Watch with sound" },
  filterLabel: { az: "Kateqoriya üzrə süz", en: "Filter by category" },
  filterAll: { az: "Hamısı", en: "All" },
  railLabel: { az: "Reklam işləri", en: "Commercial films" },
  outro: {
    az: "Oxşar çəkiliş planlaşdırırsınız?",
    en: "Planning a similar shoot?",
  },

  // PLACEHOLDER — the real showreel: poster frame, duration and source.
  reel: {
    title: { az: "Showreel", en: "Showreel" },
    year: 2026,
    durationSec: 70,
    poster: photo(3, "62% 40%"),
    source: { type: "none" },
  },

  // PLACEHOLDER — every title, brand, year, role, duration and credit below is sample data.
  works: [
    {
      id: "work-01",
      title: { az: "Layihə 01", en: "Project 01" },
      brand: "Brend 01",
      category: "commercial",
      year: 2026,
      role: role.lead,
      aspect: "9:16",
      durationSec: 34,
      poster: {
        kind: "image",
        src: "/media/videos/v-3-poster.jpg",
        alt: { az: "Fidan — reklam çarxından kadr", en: "Fidan — still from the ad film" },
        width: 1080,
        height: 1920,
        focal: "50% 30%",
      },
      preview: "/media/videos/v-3-preview.mp4",
      source: { type: "file", src: "/media/videos/v-3.mp4" },
      credits: [
        { label: credit.director, value: "Rejissor 01" },
        { label: credit.production, value: "Studiya 01" },
        { label: credit.styling, value: "Stilist 01" },
      ],
    },
    {
      id: "work-02",
      title: { az: "Layihə 02", en: "Project 02" },
      brand: "Brend 02",
      category: "campaign",
      year: 2025,
      role: role.face,
      aspect: "9:16",
      durationSec: 45,
      poster: photo(4, "50% 30%"),
      source: { type: "none" },
      credits: [
        { label: credit.director, value: "Rejissor 02" },
        { label: credit.production, value: "Studiya 02" },
      ],
    },
    {
      id: "work-03",
      title: { az: "Layihə 03", en: "Project 03" },
      brand: "Brend 03",
      category: "content",
      year: 2026,
      role: role.model,
      aspect: "9:16",
      durationSec: 20,
      poster: photo(12, "50% 30%"),
      source: { type: "none" },
      credits: [
        { label: credit.director, value: "Rejissor 01" },
        { label: credit.styling, value: "Stilist 02" },
      ],
    },
    {
      id: "work-04",
      title: { az: "Layihə 04", en: "Project 04" },
      brand: "Brend 04",
      category: "commercial",
      year: 2025,
      role: role.lead,
      aspect: "9:16",
      durationSec: 60,
      poster: photo(6, "50% 30%"),
      source: { type: "none" },
      credits: [
        { label: credit.director, value: "Rejissor 03" },
        { label: credit.production, value: "Studiya 01" },
      ],
    },
    {
      id: "work-05",
      title: { az: "Layihə 05", en: "Project 05" },
      brand: "Brend 05",
      category: "lifestyle",
      year: 2024,
      role: role.model,
      aspect: "9:16",
      durationSec: 15,
      poster: photo(13, "50% 30%"),
      source: { type: "none" },
    },
    {
      id: "work-06",
      title: { az: "Layihə 06", en: "Project 06" },
      brand: "Brend 06",
      category: "content",
      year: 2024,
      role: role.face,
      aspect: "9:16",
      durationSec: 30,
      poster: photo(7, "50% 30%"),
      source: { type: "none" },
      credits: [
        { label: credit.director, value: "Rejissor 02" },
        { label: credit.styling, value: "Stilist 03" },
      ],
    },
  ],
};
