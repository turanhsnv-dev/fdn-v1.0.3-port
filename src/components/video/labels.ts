import { ui } from "@/content/site";
import { videoUi } from "@/content/work";
import { t, type Locale } from "@/i18n/config";

import type { VideoLabels } from "./types";

/** Interface strings of the card, rail and lightbox in one language. */
export function getVideoLabels(lang: Locale): VideoLabels {
  return {
    play: t(ui.play, lang),
    close: t(ui.close, lang),
    previous: t(ui.previous, lang),
    next: t(ui.next, lang),
    comingSoon: t(videoUi.comingSoon, lang),
    watchOnInstagram: t(videoUi.watchOnInstagram, lang),
  };
}

/** 70 → "01:10" (film-slate timecode) */
export function timecode(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
