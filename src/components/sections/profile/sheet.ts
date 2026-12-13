import { profile } from "@/content/profile";
import { site, ui } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { cmToFeetInches, cmToInches } from "@/lib/format";

export type UnitSystem = "metric" | "imperial";

export interface Reading {
  value: string;
  unit?: string;
}

export interface SheetRow {
  id: string;
  label: string;
  metric: Reading;
  /** Absent for values that read the same in both systems (hair, eyes). */
  imperial?: Reading;
}

export interface Sheet {
  rows: SheetRow[];
  /** Plain-text version of the sheet per unit system, for the copy button. */
  copyText: Record<UnitSystem, string>;
}

/** Azerbaijani writes decimals with a comma: 33.5 → "33,5". */
const formatNumber = (value: number, lang: Locale): string =>
  lang === "az" ? String(value).replace(".", ",") : String(value);

const readingText = ({ value, unit }: Reading): string =>
  unit ? `${value} ${unit}` : value;

/** Resolves the stats into display rows for one language, in both unit systems. */
export function buildSheet(lang: Locale): Sheet {
  const { stats, labels } = profile;
  const cm = labels.units.cm[lang];
  const inch = labels.units.inch[lang];

  const girth = (id: string, label: string, value: number): SheetRow => ({
    id,
    label,
    metric: { value: formatNumber(value, lang), unit: cm },
    imperial: { value: formatNumber(cmToInches(value), lang), unit: inch },
  });

  const rows: SheetRow[] = [
    {
      id: "height",
      label: labels.height[lang],
      metric: { value: formatNumber(stats.heightCm, lang), unit: cm },
      imperial: { value: cmToFeetInches(stats.heightCm) },
    },
    girth("bust", labels.bust[lang], stats.bustCm),
    girth("waist", labels.waist[lang], stats.waistCm),
    girth("hips", labels.hips[lang], stats.hipsCm),
    {
      id: "shoe",
      label: labels.shoe[lang],
      metric: { value: formatNumber(stats.shoe.eu, lang), unit: "EU" },
      imperial: { value: formatNumber(stats.shoe.us, lang), unit: "US" },
    },
    { id: "hair", label: labels.hair[lang], metric: { value: stats.hair[lang] } },
    { id: "eyes", label: labels.eyes[lang], metric: { value: stats.eyes[lang] } },
  ];

  const copyText = (system: UnitSystem): string =>
    [
      `${site.name} — ${site.role[lang]} · ${site.city[lang]}`,
      ...(stats.isPlaceholder ? [`(${ui.placeholderNote[lang]})`] : []),
      ...rows.map(
        (row) => `${row.label}: ${readingText(row[system] ?? row.metric)}`,
      ),
      `${labels.measured[lang]}: ${stats.measuredOn}`,
    ].join("\n");

  return {
    rows,
    copyText: { metric: copyText("metric"), imperial: copyText("imperial") },
  };
}
