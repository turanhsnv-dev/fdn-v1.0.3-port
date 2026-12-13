import { site } from "./site";
import { photo } from "./photos";
import type { L, Still } from "./types";

/**
 * Profile — "about" copy and the digital comp card (call sheet).
 * Going live = editing this file only. Everything marked PLACEHOLDER
 * must be replaced with real data before the link is sent to anyone.
 */

/** Body measurements, stored in metric. Imperial values are derived in code. */
export interface ProfileStats {
  /**
   * While true the sheet (and the copied text) is labelled as sample content,
   * so dummy measurements can never be mistaken for real ones.
   * Set to false once every value below is real.
   */
  isPlaceholder: boolean;
  /** ISO year-month the measurements were taken, e.g. "2026-12". */
  measuredOn: string;
  heightCm: number;
  bustCm: number;
  waistCm: number;
  hipsCm: number;
  /** Shoe sizes are separate systems, not a unit conversion — store both. */
  shoe: { eu: number; us: number };
  hair: L;
  eyes: L;
  /* Weight is deliberately not part of this card. Do not add it. */
}

export interface ProfileDetail {
  id: string;
  label: L;
  value: L;
}

export interface ProfileContent {
  /** Section title; the part between *asterisks* is set in italic. */
  title: L;
  /** Two or three first-person sentences; *asterisks* mark the italic phrase. */
  bio: L;
  portrait: {
    media: Still;
    /** Mono caption lines printed beside (mobile) or under (desktop) the plate. */
    slate: readonly L[];
  };
  stats: ProfileStats;
  /** Public path of the comp-card PDF (e.g. "/fidan-comp-card.pdf"), or null to hide the link. */
  compCardPdf: string | null;
  details: readonly ProfileDetail[];
  labels: {
    sheet: L;
    measured: L;
    unitToggle: L;
    height: L;
    bust: L;
    waist: L;
    hips: L;
    shoe: L;
    hair: L;
    eyes: L;
    units: { cm: L; inch: L };
    copy: L;
    copyFailed: L;
    compCard: L;
    details: L;
  };
}

const same = (value: string): L => ({ az: value, en: value });

export const profile: ProfileContent = {
  title: { az: "Haqqım*da*", en: "About *Fidan*" },

  bio: {
    az: "Mən Fidan — Bakıda yaşayan reklam modeliyəm. Brendlərin reklam çarxlarında və kampaniya fotosessiyalarında çəkilirəm. Kamera qarşısında *rahatam*, çəkiliş meydançasına isə həmişə vaxtında və hazırlıqlı gəlirəm.",
    en: "I’m Fidan, a commercial model based in Baku. I work with brands on ad films and photo campaigns. I’m *at ease* on camera, and I arrive on set on time and prepared.",
  },

  portrait: {
    // PLACEHOLDER — replace with { kind: "image", src, alt, width, height, focal }.
    media: photo(12, "50% 25%"),
    slate: [
      same("Frame 01"),
      same("4:5"),
      { az: "Portret", en: "Portrait" },
      same(String(site.year)),
    ],
  },

  // PLACEHOLDER — sample measurements, not Fidan's real ones.
  stats: {
    isPlaceholder: true,
    measuredOn: "2026-12",
    heightCm: 172,
    bustCm: 84,
    waistCm: 62,
    hipsCm: 90,
    shoe: { eu: 38, us: 7.5 },
    hair: { az: "Tünd şabalıdı", en: "Dark brown" },
    eyes: { az: "Qəhvəyi", en: "Brown" },
  },

  // PLACEHOLDER — put the PDF in /public and set its path here to show the download link.
  compCardPdf: null,

  // PLACEHOLDER — plausible sample values; confirm each one with Fidan.
  details: [
    {
      id: "languages",
      label: { az: "Dillər", en: "Languages" },
      value: {
        az: "Azərbaycan dili (ana dili), rus dili, ingilis dili",
        en: "Azerbaijani (native), Russian, English",
      },
    },
    {
      id: "location",
      label: { az: "Məkan", en: "Based in" },
      value: {
        az: `${site.city.az}, ${site.country.az}`,
        en: `${site.city.en}, ${site.country.en}`,
      },
    },
    {
      id: "travel",
      label: { az: "Səfər", en: "Travel" },
      value: {
        az: "Ölkə daxilində və xaricdə çəkilişlərə hazıram",
        en: "Available for shoots across Azerbaijan and abroad",
      },
    },
    {
      id: "representation",
      label: { az: "Təmsilçilik", en: "Representation" },
      value: {
        az: "Müstəqil — sorğular birbaşa qəbul olunur",
        en: "Independent — direct bookings",
      },
    },
    {
      id: "skills",
      label: { az: "Bacarıqlar", en: "Skills" },
      value: {
        az: "Kamera qarşısında mətn, məhsul təqdimatı, ifadəli mimika, əl və üz yaxın planları",
        en: "Lines to camera, product presentation, expressive facial work, hand and face detail shots",
      },
    },
  ],

  labels: {
    sheet: { az: "Ölçülər", en: "Measurements" },
    measured: { az: "Ölçülüb", en: "Measured" },
    unitToggle: { az: "Ölçü vahidi", en: "Units" },
    height: { az: "Boy", en: "Height" },
    bust: { az: "Sinə", en: "Bust" },
    waist: { az: "Bel", en: "Waist" },
    hips: { az: "Omba", en: "Hips" },
    shoe: { az: "Ayaqqabı", en: "Shoe" },
    hair: { az: "Saç", en: "Hair" },
    eyes: { az: "Göz rəngi", en: "Eyes" },
    units: {
      cm: { az: "sm", en: "cm" },
      inch: { az: "düym", en: "in" },
    },
    copy: { az: "Ölçüləri kopyala", en: "Copy measurements" },
    copyFailed: { az: "Kopyalamaq alınmadı", en: "Couldn’t copy" },
    compCard: { az: "Komp-kart (PDF)", en: "Comp card (PDF)" },
    details: { az: "Əlavə məlumat", en: "Details" },
  },
};
