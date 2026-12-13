import { timecode, type VideoEntry } from "@/components/video";
import { collabs, type Collab } from "@/content/collabs";
import { categoryLabels } from "@/content/types";
import { t, type Locale } from "@/i18n/config";
import { formatDuration, pad2 } from "@/lib/format";

/** A collaboration as the shared card and lightbox see it. */
export function toCollabEntry(collab: Collab, index: number, lang: Locale): VideoEntry {
  const number = pad2(index + 1);

  return {
    id: collab.id,
    number,
    title: t(collab.look, lang),
    byline: { text: collab.artist },
    meta: [
      { text: t(collabs.creditPrefix, lang) },
      { text: `@${collab.handle}`, lang: "en", keepCase: true, joiner: " — " },
      { text: String(collab.year) },
    ],
    slate: [
      { text: `${t(collabs.slatePrefix, lang)} ${number}` },
      { text: t(categoryLabels.content, lang) },
      { text: timecode(collab.durationSec) },
    ],
    aspect: "9:16",
    duration: formatDuration(collab.durationSec),
    poster: collab.poster,
    preview: collab.preview,
    source: collab.source,
    credits: (collab.credits ?? []).map((credit) => ({
      label: t(credit.label, lang),
      value: credit.value,
    })),
  };
}
