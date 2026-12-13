import type { VideoEntry } from "@/components/video";
import { timecode } from "@/components/video";
import { categoryLabels, type Category } from "@/content/types";
import { videoUi, work, type WorkItem } from "@/content/work";
import { t, type Locale } from "@/i18n/config";
import { formatDuration, pad2 } from "@/lib/format";

/** A work as the client-side browser needs it: resolved strings plus its filter key. */
export interface WorkEntry extends VideoEntry {
  category: Category;
}

export interface WorkFilter {
  /** "all" or a category key. */
  value: string;
  label: string;
  count: string;
}

/** Order of the filter chips. */
const CATEGORY_ORDER: readonly Category[] = ["commercial", "campaign", "content", "lifestyle"];

export function toWorkEntry(item: WorkItem, index: number, lang: Locale): WorkEntry {
  const number = pad2(index + 1);
  const category = t(categoryLabels[item.category], lang);

  return {
    id: item.id,
    number,
    category: item.category,
    title: t(item.title, lang),
    byline: item.brand ? { text: item.brand, lang: "en" } : null,
    meta: [{ text: category }, { text: String(item.year) }, { text: t(item.role, lang) }],
    slate: [
      { text: `${t(videoUi.slatePrefix, lang)} ${number}`, lang: "en" },
      { text: category },
      { text: timecode(item.durationSec) },
    ],
    aspect: item.aspect,
    duration: formatDuration(item.durationSec),
    poster: item.poster,
    preview: item.preview,
    source: item.source,
    credits: (item.credits ?? []).map((credit) => ({
      label: t(credit.label, lang),
      value: credit.value,
    })),
  };
}

export function reelEntry(lang: Locale): VideoEntry {
  const { reel } = work;
  const parts = [
    { text: t(reel.title, lang) },
    { text: String(reel.year) },
    { text: timecode(reel.durationSec) },
  ];

  return {
    id: "reel",
    number: "00",
    title: t(reel.title, lang),
    byline: null,
    meta: parts.slice(1),
    slate: parts,
    aspect: "16:9",
    duration: formatDuration(reel.durationSec),
    poster: reel.poster,
    source: reel.source,
    credits: [],
  };
}

/** "Hamısı" plus one chip per category that actually has films. */
export function workFilters(lang: Locale): WorkFilter[] {
  const countOf = (category: Category) =>
    work.works.filter((item) => item.category === category).length;

  return [
    { value: "all", label: t(work.filterAll, lang), count: pad2(work.works.length) },
    ...CATEGORY_ORDER.filter((category) => countOf(category) > 0).map((category) => ({
      value: category,
      label: t(categoryLabels[category], lang),
      count: pad2(countOf(category)),
    })),
  ];
}

/** "06 İŞ · 2024—2026", derived from the data. */
export function workCount(lang: Locale): string {
  const years = work.works.map((item) => item.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const span = first === last ? String(first) : `${first}—${last}`;

  return `${pad2(work.works.length)} ${t(work.countUnit, lang)} · ${span}`;
}
