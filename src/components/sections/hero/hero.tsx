import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { categoryLabels } from "@/content/types";
import { work } from "@/content/work";
import { t, type Locale } from "@/i18n/config";
import { formatDuration } from "@/lib/format";

import { CoverCopy } from "./cover-copy";
import { CoverPhoto } from "./cover-photo";

const TITLE_ID = "cover-title";

interface HeroProps {
  lang: Locale;
}

/**
 * The cover: a full-bleed photo with the headline, one line of positioning and
 * two ways in on top of it. On phones the photo sits above the text and fades
 * into the paper. Layout lives in `styles/hero.css`.
 */
export function Hero({ lang }: HeroProps) {
  return (
    <section id="top" aria-labelledby={TITLE_ID} className="cover relative isolate overflow-x-clip">
      <CoverPhoto media={hero.cover} lang={lang} />

      <div className="shell cover__grid">
        <CoverCopy
          id={TITLE_ID}
          name={site.name}
          eyebrow={`${t(site.role, lang)} · ${t(site.city, lang)}`}
          lines={hero.headline[lang]}
          subline={t(hero.subline, lang)}
          primary={{ label: t(hero.primaryCta.label, lang), href: hero.primaryCta.href }}
          reel={{
            label: t(hero.reelCta.label, lang),
            href: hero.reelCta.href,
            duration: formatDuration(work.reel.durationSec),
          }}
        />

        <p aria-hidden data-reveal className="cover__side cover-fade [--d:1000ms]">
          {t(site.city, lang)}, {t(site.country, lang)}
        </p>
      </div>

      <ul
        data-surface="darkroom"
        data-reveal
        className="cover__fields cover-fade bg-transparent [--d:1100ms]"
      >
        {hero.fields.map((field) => (
          <li key={field}>{t(categoryLabels[field], lang)}</li>
        ))}
      </ul>
    </section>
  );
}
