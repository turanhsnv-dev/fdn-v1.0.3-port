import type { Credit, L, Still, VideoSource } from "./types";
import { photo } from "./photos";

/**
 * Creative collaborations with stylists, artists and studios (the vellum band).
 *
 * Going live = editing this file only: real artist names and handles, a real
 * 9:16 `poster` (an `ImageMedia` object) and the film `source` for each look.
 */

export interface Collab {
  id: string;
  /** Stylist, artist or studio, as they want to be credited. */
  artist: string;
  role: L;
  /** Instagram handle without the "@". */
  handle: string;
  /** Profile link. Leave out until the handle is real — it then shows as plain text. */
  url?: string;
  /** Name of the look. */
  look: L;
  year: number;
  durationSec: number;
  /** Vertical (9:16) frame. */
  poster: Still;
  /** Muted loop for the card, e.g. "/media/collab-01-preview.mp4". */
  preview?: string;
  source: VideoSource;
  credits?: Credit[];
}

export interface CollabsContent {
  /** One word in *asterisks* is set in italic. */
  title: L;
  lede: L;
  artistsLabel: L;
  railLabel: L;
  /** Short credit prefix in the mono caption: "STİL — @handle · 2026". */
  creditPrefix: L;
  /** Film-slate prefix on a placeholder plate: "OBRAZ 01 — KONTENT — 00:24". */
  slatePrefix: L;
  items: Collab[];
}

const role = {
  stylist: { az: "Stilist", en: "Stylist" },
  team: { az: "Stil komandası", en: "Styling team" },
  studio: { az: "Yaradıcı studiya", en: "Creative studio" },
} as const satisfies Record<string, L>;

export const collabs: CollabsContent = {
  title: { az: "Kreativ *əməkdaşlıqlar*", en: "Creative *collaborations*" },
  lede: {
    az: "Stilistlər, sənətçilər və yaradıcı komandalarla birgə yaradılan obrazlar.",
    en: "Looks created together with stylists, artists and creative teams.",
  },
  artistsLabel: { az: "Əməkdaş sənətçilər", en: "Collaborators" },
  railLabel: { az: "Kreativ əməkdaşlıqlar", en: "Creative collaborations" },
  creditPrefix: { az: "Stil", en: "Styling" },
  slatePrefix: { az: "Obraz", en: "Look" },

  // PLACEHOLDER — artists, handles, look names and years are sample data.
  items: [
    {
      id: "collab-01",
      artist: "Stilist 01",
      role: role.stylist,
      handle: "stilist01",
      look: { az: "Obraz 01", en: "Look 01" },
      year: 2026,
      durationSec: 24,
      poster: photo(9, "50% 30%"),
      source: { type: "none" },
    },
    {
      id: "collab-02",
      artist: "Stilist 02",
      role: role.team,
      handle: "stilist02",
      look: { az: "Obraz 02", en: "Look 02" },
      year: 2026,
      durationSec: 18,
      poster: photo(8, "50% 25%"),
      source: { type: "none" },
    },
    {
      id: "collab-03",
      artist: "Studiya 03",
      role: role.studio,
      handle: "studiya03",
      look: { az: "Obraz 03", en: "Look 03" },
      year: 2025,
      durationSec: 32,
      poster: photo(13, "50% 30%"),
      source: { type: "none" },
    },
  ],
};
