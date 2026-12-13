import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((lang) => [lang, `${site.url}/${lang}`]),
  );

  return locales.map((lang) => ({
    url: `${site.url}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === "az" ? 1 : 0.8,
    alternates: { languages },
  }));
}
