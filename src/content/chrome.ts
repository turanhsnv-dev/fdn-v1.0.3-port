import type { L } from "./types";

/**
 * Copy for the site chrome (masthead, mobile menu, mobile booking bar) that is
 * not already covered by `nav`, `ui` and `contact` in `site.ts`.
 */
export interface ChromeContent {
  /** Accessible name of the small wordmark link. */
  homeLabel: L;
  navLabel: L;
  languageLabel: L;
  menu: {
    /** Screen-reader summary of the full-screen menu. */
    description: L;
    channelsTitle: L;
    whatsappLabel: L;
    whatsappAction: L;
    emailLabel: L;
    instagramLabel: L;
  };
  bar: {
    label: L;
    whatsapp: L;
    /** Third segment: jumps to the measurements until a comp-card PDF exists. */
    stats: L;
  };
}

export const chrome: ChromeContent = {
  homeLabel: { az: "Fidan — səhifənin əvvəlinə", en: "Fidan — back to top" },
  navLabel: { az: "Əsas naviqasiya", en: "Main navigation" },
  languageLabel: { az: "Dil seçimi", en: "Language" },
  menu: {
    description: {
      az: "Səhifənin bölmələri və əlaqə kanalları",
      en: "Page sections and contact channels",
    },
    channelsTitle: { az: "Birbaşa əlaqə", en: "Direct contact" },
    whatsappLabel: { az: "WhatsApp", en: "WhatsApp" },
    whatsappAction: { az: "Mesaj yaz", en: "Send a message" },
    emailLabel: { az: "E-poçt", en: "E-mail" },
    instagramLabel: { az: "Instagram", en: "Instagram" },
  },
  bar: {
    label: { az: "Sürətli əlaqə", en: "Quick contact" },
    whatsapp: { az: "WhatsApp", en: "WhatsApp" },
    stats: { az: "Ölçülər", en: "Stats" },
  },
};
