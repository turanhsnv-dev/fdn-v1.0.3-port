import type { L } from "./types";

/**
 * Back cover (contact / booking) and colophon copy.
 *
 * Channel data — WhatsApp number, e-mail address, Instagram handle — lives in
 * `contact` in ./site.ts. This file holds the wording around it and the brief
 * form. Going live = editing the PLACEHOLDER lines below and the ones in site.ts.
 */

export type ChannelId = "whatsapp" | "email" | "instagram";

export interface ContactChannel {
  id: ChannelId;
  label: L;
  /** Small mono line. E-mail and Instagram show the address / @handle instead. */
  detail?: L;
}

export type BriefFieldId =
  | "name"
  | "company"
  | "contact"
  | "projectType"
  | "dates"
  | "location"
  | "usage"
  | "budget"
  | "message";

export interface BriefFieldCopy {
  label: L;
  /** Short clarification set next to the label. */
  hint?: L;
  placeholder?: L;
  /** The brief cannot be sent while a required field is empty. */
  required?: boolean;
}

export interface BriefContent {
  /** Label of the pill that opens the form. */
  trigger: L;
  /** One line under the pill. */
  triggerNote: L;
  /** Sheet heading; wrap one word in *asterisks* to set it in italic. */
  title: L;
  description: L;
  /** Explains the dot that marks required fields. */
  requiredLegend: L;
  fields: Record<BriefFieldId, BriefFieldCopy>;
  projectTypes: readonly { id: string; label: L }[];
  errorRequired: L;
  submit: { whatsapp: L; email: L };
  /** Shown after the message has been handed over to WhatsApp / the mail app. */
  sent: { whatsapp: L; email: L };
  /** First line of the composed message, and the e-mail subject. */
  message: { greeting: L; subject: L };
}

export interface ContactSectionContent {
  /** Availability line next to the dot. */
  availability: L;
  /** Display line; wrap one word in *asterisks* to set it in italic. */
  title: L;
  channels: readonly ContactChannel[];
  /** Screen-reader hint appended to links that open a new tab. */
  newTab: L;
  /** Practical notes beside the channels. */
  notes: readonly L[];
  brief: BriefContent;
}

export const contactSection: ContactSectionContent = {
  // PLACEHOLDER — confirm current availability before launch.
  availability: {
    az: "Yeni layihələr üçün açıqdır",
    en: "Open for new projects",
  },
  title: { az: "Əməkdaşlıq *edək.*", en: "Let's work *together.*" },
  channels: [
    {
      id: "whatsapp",
      label: { az: "WhatsApp", en: "WhatsApp" },
      detail: { az: "Ən sürətli cavab", en: "Fastest reply" },
    },
    { id: "email", label: { az: "E-poçt", en: "E-mail" } },
    { id: "instagram", label: { az: "Instagram", en: "Instagram" } },
  ],
  newTab: { az: "yeni pəncərədə açılır", en: "opens in a new tab" },
  notes: [
    // PLACEHOLDER — confirm the reply time, travel and languages with Fidan.
    { az: "24 saat ərzində cavab", en: "Reply within 24 hours" },
    { az: "Bakı · səfərə hazır", en: "Baku · available to travel" },
    {
      az: "Azərbaycan, rus və ingilis dilləri",
      en: "Azerbaijani, Russian, English",
    },
    {
      az: "Yalnız şirkət və agentlik sorğuları",
      en: "Company and agency enquiries only",
    },
  ],
  brief: {
    trigger: { az: "Brif göndər", en: "Send a brief" },
    triggerNote: {
      az: "Tarixlər və istifadə şərtləri bəllidirsə, qısa forma ilə yazın.",
      en: "Know your dates and usage already? Put them in a short form.",
    },
    title: { az: "Layihə *brifi*", en: "Project *brief*" },
    description: {
      az: "Bildiklərinizi yazın — brif hazır mesaj kimi WhatsApp-da və ya e-poçt proqramınızda açılacaq.",
      en: "Fill in what you know — the brief opens as a ready-to-send message in WhatsApp or your e-mail app.",
    },
    requiredLegend: {
      az: "Nöqtə ilə işarələnmiş xanalar mütləqdir.",
      en: "Fields marked with a dot are required.",
    },
    fields: {
      name: {
        label: { az: "Ad və soyad", en: "Name" },
        required: true,
      },
      company: {
        label: { az: "Şirkət", en: "Company" },
        placeholder: { az: "Brend və ya agentlik", en: "Brand or agency" },
      },
      contact: {
        label: { az: "E-poçt və ya telefon", en: "E-mail or phone" },
        required: true,
      },
      projectType: {
        label: { az: "Layihə növü", en: "Project type" },
        placeholder: { az: "Seçin", en: "Select" },
      },
      dates: {
        label: { az: "Tarixlər", en: "Dates" },
        placeholder: { az: "məs. 12–14 mart", en: "e.g. 12–14 March" },
      },
      location: {
        label: { az: "Məkan", en: "Location" },
        placeholder: { az: "Şəhər, studiya", en: "City, studio" },
      },
      usage: {
        label: { az: "İstifadə", en: "Usage" },
        hint: { az: "media, ərazi, müddət", en: "media, territory, term" },
        placeholder: {
          az: "məs. rəqəmsal · Azərbaycan · 12 ay",
          en: "e.g. digital · Azerbaijan · 12 months",
        },
      },
      budget: {
        label: { az: "Büdcə", en: "Budget" },
        hint: { az: "istəyə bağlı", en: "optional" },
      },
      message: {
        label: { az: "Mesaj", en: "Message" },
        placeholder: {
          az: "Layihə haqqında bir neçə cümlə",
          en: "A few lines about the project",
        },
        required: true,
      },
    },
    projectTypes: [
      { id: "commercial", label: { az: "Reklam çarxı", en: "Commercial" } },
      { id: "photo", label: { az: "Fotosessiya", en: "Photo shoot" } },
      {
        id: "creative",
        label: { az: "Kreativ layihə", en: "Creative project" },
      },
      { id: "social", label: { az: "Sosial media", en: "Social media" } },
      { id: "other", label: { az: "Digər", en: "Other" } },
    ],
    errorRequired: {
      az: "Bu xananı doldurun.",
      en: "Please fill in this field.",
    },
    submit: {
      whatsapp: { az: "WhatsApp ilə göndər", en: "Send via WhatsApp" },
      email: { az: "E-poçtla göndər", en: "Send by e-mail" },
    },
    sent: {
      whatsapp: {
        az: "Brif WhatsApp-da açıldı — orada «Göndər» düyməsinə toxunun.",
        en: "Your brief is open in WhatsApp — tap Send there to finish.",
      },
      email: {
        az: "Brif e-poçt proqramınızda açıldı — məktubu oradan göndərin.",
        en: "Your brief is open in your e-mail app — send it from there.",
      },
    },
    message: {
      greeting: {
        az: "Salam, Fidan! Layihə brifi:",
        en: "Hello Fidan! Project brief:",
      },
      subject: { az: "Layihə brifi", en: "Project brief" },
    },
  },
};

export interface ColophonContent {
  /** Label before `site.lastUpdated`. */
  updated: L;
  /** Accessible name of the AZ / EN switch. */
  language: L;
  /** Accessible name of the footer landmark's link group. */
  links: L;
  sectionsTitle: L;
  channelsTitle: L;
  tagline: L;
  ticker: readonly L[];
}

export const colophon: ColophonContent = {
  updated: { az: "Son yenilənmə", en: "Last updated" },
  language: { az: "Dil", en: "Language" },
  links: { az: "Keçidlər", en: "Links" },
  sectionsTitle: { az: "Bölmələr", en: "Sections" },
  channelsTitle: { az: "Əlaqə", en: "Contact" },
  tagline: {
    az: "Hekayənizi birlikdə *canlandıraq.*",
    en: "Let’s bring your story *to life.*",
  },
  ticker: [
    { az: "Reklam", en: "Commercial" },
    { az: "Kampaniya", en: "Campaign" },
    { az: "Kontent", en: "Content" },
    { az: "Həyat tərzi", en: "Lifestyle" },
  ],
};
