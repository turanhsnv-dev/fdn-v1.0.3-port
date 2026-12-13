import type { L } from "./types";

/**
 * Global facts about the site and its owner.
 * Everything marked PLACEHOLDER must be replaced with real data before launch.
 */

export type SectionId =
  | "top"
  | "work"
  | "about"
  | "portfolio"
  | "collabs"
  | "digitals"
  | "services"
  | "contact";

export const site = {
  name: "Fidan",
  /** The nameplate is a logo: always set in Azerbaijani casing, in both languages. */
  wordmark: "FİDAN",
  /** PLACEHOLDER — production domain, used for canonical URLs and link previews. */
  url: "https://fidan.example",
  year: 2026,
  /** ISO year-month of the last content update. */
  lastUpdated: "2026-12",
  role: { az: "Reklam modeli", en: "Commercial model" },
  city: { az: "Bakı", en: "Baku" },
  country: { az: "Azərbaycan", en: "Azerbaijan" },
  seo: {
    title: {
      az: "Fidan — Reklam modeli · Bakı",
      en: "Fidan — Commercial model · Baku",
    },
    description: {
      az: "Bakıda reklam modeli. Reklam çarxları, kampaniya çəkilişləri, portfolio və əməkdaşlıq üçün əlaqə.",
      en: "Commercial model based in Baku. Ad films, campaign shoots, portfolio and booking contact.",
    },
  },
} as const satisfies {
  name: string;
  wordmark: string;
  url: string;
  year: number;
  lastUpdated: string;
  role: L;
  city: L;
  country: L;
  seo: { title: L; description: L };
};

/** Main navigation (masthead and mobile menu). */
export const nav: readonly { id: SectionId; label: L }[] = [
  { id: "work", label: { az: "Çəkilişlər", en: "Work" } },
  { id: "about", label: { az: "Haqqımda", en: "About" } },
  { id: "portfolio", label: { az: "Portfolio", en: "Portfolio" } },
  { id: "contact", label: { az: "Əlaqə", en: "Contact" } },
];

/**
 * Contact channels. Work details only — never a home address or personal number.
 * PLACEHOLDER values throughout.
 */
export const contact = {
  /** International format, digits only (used in https://wa.me/<number>). */
  whatsappNumber: "994000000000",
  whatsappPrefill: {
    az: "Salam, Fidan! Reklam çəkilişi ilə bağlı əməkdaşlıq təklifimiz var.",
    en: "Hello Fidan! We would like to discuss a commercial shoot.",
  },
  /** Split so the address is not sitting in the HTML as plain crawlable text. */
  email: { user: "booking", domain: "fidan.example" },
  instagram: { handle: "fidan", url: "https://instagram.com/" },
} as const;

/** Small interface labels reused across sections. */
export const ui = {
  book: { az: "Əməkdaşlıq", en: "Book" },
  bookLong: { az: "Əməkdaşlıq üçün yaz", en: "Book Fidan" },
  menu: { az: "Menyu", en: "Menu" },
  close: { az: "Bağla", en: "Close" },
  previous: { az: "Əvvəlki", en: "Previous" },
  next: { az: "Növbəti", en: "Next" },
  play: { az: "Oynat", en: "Play" },
  pause: { az: "Dayandır", en: "Pause" },
  resume: { az: "Davam et", en: "Resume" },
  watch: { az: "Bax", en: "Watch" },
  copy: { az: "Kopyala", en: "Copy" },
  copied: { az: "Kopyalandı", en: "Copied" },
  backToTop: { az: "Yuxarı", en: "Back to top" },
  skipToContent: { az: "Məzmuna keç", en: "Skip to content" },
  placeholderNote: { az: "Nümunə məzmun", en: "Sample content" },
  languageName: { az: "Azərbaycan dili", en: "English" },
} as const satisfies Record<string, L>;
