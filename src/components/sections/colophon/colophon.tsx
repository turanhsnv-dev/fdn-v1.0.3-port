import Link from "next/link";

import { colophon, contactSection } from "@/content/contact";
import { nav, site, ui } from "@/content/site";
import { locales, t, type Locale } from "@/i18n/config";
import { whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface ColophonProps {
  lang: Locale;
}

const linkClass =
  "group/link inline-flex min-h-11 items-center gap-2 transition-colors duration-350 ease-editorial text-soft fine:hover:text-fg";

/** Hairline that draws itself under a link on hover. */
function Underline() {
  return (
    <span
      aria-hidden
      className="h-px w-0 bg-current transition-[width] duration-500 ease-editorial group-hover/link:w-5"
    />
  );
}

/**
 * The colophon closes the back cover: a promise with a booking button, two
 * short link columns, a slim bar (legal line, time in Baku, language, back to
 * top), and the name in italic across the full width, fading out towards the foot.
 */
export function Colophon({ lang }: ColophonProps) {
  const external = {
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;

  return (
    <footer data-surface="oxblood" className="overflow-hidden">
      <div className="shell">
        <div className="pt-16 text-center md:pt-28">
          {/* Promise + call to action */}
          <div className="flex flex-col items-center">
            <p className="flex items-center gap-3 font-mono text-label text-soft uppercase">
              <span aria-hidden className="size-2 rounded-full bg-paper" />
              {t(contactSection.availability, lang)}
            </p>
            <p className="mt-6 max-w-[16ch] font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] text-balance">
              {t(colophon.tagline, lang)
                .split("*")
                .map((part, index) =>
                  index % 2 === 1 ? (
                    <em key={index}>{part}</em>
                  ) : (
                    <span key={index}>{part}</span>
                  ),
                )}
            </p>
            <a
              href={whatsappHref(lang)}
              {...external}
              className="group/cta mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-paper px-7 text-[1.0625rem] font-medium text-oxblood transition-transform duration-500 ease-editorial fine:hover:-translate-y-0.5"
            >
              {t(ui.bookLong, lang)}
              <span
                aria-hidden
                className="transition-transform duration-500 ease-editorial group-hover/cta:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Section links */}
        <nav
          aria-label={t(colophon.links, lang)}
          className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-1 font-mono text-label text-soft uppercase md:mt-24"
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cn(linkClass, "min-h-11")}
            >
              {t(item.label, lang)}
              <Underline />
            </a>
          ))}
        </nav>

        {/* Bar */}
        <div className="mt-4 mb-4 flex flex-col-reverse gap-x-8 gap-y-6 border-t border-rule py-6 font-mono text-label text-soft uppercase md:flex-row md:items-center md:justify-between">
          <p className="flex flex-col gap-x-4 gap-y-1 md:flex-row md:items-center">
            <span>
              © {site.year} <span lang="az">{site.name}</span>
            </span>
            <span aria-hidden className="hidden md:inline">
              ·
            </span>
            <span>
              {site.city[lang]}, {site.country[lang]}
            </span>
          </p>

          <div className="flex items-center justify-between gap-x-6 md:justify-end">
            <span
              role="group"
              aria-label={t(colophon.language, lang)}
              className="flex items-center"
            >
              {locales.map((locale, index) => (
                <span key={locale} className="flex items-center">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  <Link
                    href={`/${locale}`}
                    hrefLang={locale}
                    lang={locale}
                    aria-label={ui.languageName[locale]}
                    aria-current={locale === lang ? "true" : undefined}
                    className={cn(
                      "inline-flex h-11 min-w-11 items-center justify-center transition-colors duration-350 ease-editorial fine:hover:text-fg",
                      locale === lang && "text-fg",
                    )}
                  >
                    {locale.toUpperCase()}
                  </Link>
                </span>
              ))}
            </span>
            <a
              href="#top"
              aria-label={t(ui.backToTop, lang)}
              className="grid size-12 place-items-center rounded-full border border-rule-strong text-fg transition-colors duration-350 ease-editorial fine:hover:bg-fg fine:hover:text-page"
            >
              <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
