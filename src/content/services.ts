import type { L, Still } from "./types";
import { photo } from "./photos";

/**
 * Section 8 — services and how booking works.
 * All copy and the hover plates live here; going live is an edit of this file.
 */

export interface Service {
  /** Stable key (React keys, accordion values). */
  id: string;
  title: L;
  /** Short format qualifier, set as a mono slate. */
  format: L;
  /** One sentence. */
  description: L;
  /**
   * Decorative frame that follows the pointer on desktop; the row's type prints
   * over it, so keep it light. Replace the placeholder with an `ImageMedia`
   * object to show a real still.
   */
  media: Still;
}

export interface ProcessStep {
  id: string;
  title: L;
  /** One line. */
  description: L;
}

export interface ServicesContent {
  /** Wrap one word in *asterisks* to set it in italic. */
  title: L;
  lede: L;
  items: readonly Service[];
  process: {
    title: L;
    /** Mono caption beside the heading: where the process starts and ends. */
    span: L;
    steps: readonly ProcessStep[];
  };
  /** Mono fine print about how the fee is set. */
  ratesNote: L;
  cta: L;
}

export const services: ServicesContent = {
  title: { az: "*Xidmətlər*", en: "*Services*" },
  lede: {
    az: "Otuz saniyəlik çarxdan uzunmüddətli səfirliyə qədər — hər formatda eyni diqqət.",
    en: "From a thirty-second spot to a long-term ambassadorship — the same care in every format.",
  },

  items: [
    {
      id: "commercials",
      title: { az: "Reklam çarxları", en: "Commercials" },
      format: { az: "TV / rəqəmsal", en: "TV / digital" },
      description: {
        az: "Televiziya və rəqəmsal platformalar üçün reklam çarxlarında əsas və ikinci plan rolları.",
        en: "Lead and supporting roles in commercials for television and digital platforms.",
      },
      // PLACEHOLDER — swap for a real still from a commercial.
      media: photo(12, "50% 30%"),
    },
    {
      id: "campaigns",
      title: {
        az: "Brend kampaniyaları və fotosessiya",
        en: "Brand campaigns and stills",
      },
      format: { az: "Foto / video", en: "Photo / video" },
      description: {
        az: "Kampaniya vizualları, kataloq və lukbuk çəkilişləri — studiyada və ya məkanda.",
        en: "Campaign visuals, catalogue and lookbook shoots — in the studio or on location.",
      },
      // PLACEHOLDER — swap for a real campaign still.
      media: photo(5, "50% 30%"),
    },
    {
      id: "creative",
      title: {
        az: "Kreativ və stil layihələri",
        en: "Creative and styling projects",
      },
      format: { az: "Əməkdaşlıq", en: "Collaboration" },
      description: {
        az: "Stilistlər, rejissorlar və yaradıcı komandalarla birgə video və foto layihələri, nümayiş çəkilişləri.",
        en: "Video and photo projects made with stylists, directors and creative teams, including demonstration shoots.",
      },
      // PLACEHOLDER — swap for a real still from a creative collaboration.
      media: photo(6, "50% 30%"),
    },
    {
      id: "social",
      title: { az: "Sosial media kontenti", en: "Social media content" },
      format: { az: "Şaquli video", en: "Vertical video" },
      description: {
        az: "Sosial şəbəkələr üçün şaquli formatda qısa videolar və brend hesabları üçün kontent.",
        en: "Short vertical videos for social platforms and content for brand accounts.",
      },
      // PLACEHOLDER — swap for a real frame from social content.
      media: photo(14, "50% 30%"),
    },
    {
      id: "events",
      title: {
        az: "Tədbir və brend səfirliyi",
        en: "Events and brand ambassadorship",
      },
      format: { az: "Uzunmüddətli", en: "Long-term" },
      description: {
        az: "Təqdimat və tədbirlərdə brendin təmsil olunması, uzunmüddətli səfirlik əməkdaşlıqları.",
        en: "Representing the brand at launches and events, and long-term ambassador partnerships.",
      },
      // PLACEHOLDER — swap for a real event still.
      media: photo(4, "50% 40%"),
    },
  ],

  process: {
    title: { az: "Necə *işləyir*", en: "How booking *works*" },
    span: { az: "Sorğudan çəkilişə", en: "From enquiry to shoot" },
    steps: [
      {
        id: "enquiry",
        title: { az: "Sorğu", en: "Enquiry" },
        description: {
          az: "Layihə, brend və təxmini tarixlər barədə qısa mesaj yazırsınız.",
          en: "You send a short message about the project, the brand and approximate dates.",
        },
      },
      {
        id: "brief",
        title: { az: "Brif və tarixlər", en: "Brief and dates" },
        description: {
          az: "Ssenari, məkan və qrafik dəqiqləşir; tarixlər qarşılıqlı təsdiqlənir.",
          en: "Script, location and schedule are settled; dates are confirmed on both sides.",
        },
      },
      {
        id: "fee",
        title: {
          az: "Qonorar və istifadə hüquqları",
          en: "Fee and usage rights",
        },
        description: {
          az: "Qonorar, istifadə müddəti, ərazi və media yazılı şəkildə razılaşdırılır.",
          en: "The fee, usage term, territory and media are agreed in writing.",
        },
      },
      {
        id: "shoot",
        title: { az: "Çəkiliş", en: "Shoot" },
        description: {
          az: "Çəkiliş günü — vaxtında, hazırlıqlı və komanda ilə bir ritmdə.",
          en: "Shoot day — on time, prepared and in step with the crew.",
        },
      },
    ],
  },

  ratesNote: {
    az: "Qonorar istifadə müddəti, ərazi və mediaya görə müəyyən olunur; sorğu əsasında göndərilir.",
    en: "Fees depend on the usage term, territory and media; rates are sent on request.",
  },
  cta: { az: "Sorğu göndər", en: "Send an enquiry" },
};
