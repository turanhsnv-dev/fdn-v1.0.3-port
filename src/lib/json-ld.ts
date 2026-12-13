import { contact, site } from "@/content/site";
import type { Locale } from "@/i18n/config";

/** schema.org `Person` description of the site's owner, for search engines. */
export function personJsonLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role[lang],
    url: `${site.url}/${lang}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city[lang],
      addressCountry: "AZ",
    },
    sameAs: [contact.instagram.url],
  };
}

/** Serialises JSON-LD safely for an inline <script> tag. */
export const serializeJsonLd = (data: object): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
