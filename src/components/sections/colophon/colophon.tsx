import Link from "next/link";

import { colophon, contactSection } from "@/content/contact";
import { contact, site, ui } from "@/content/site";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface ColophonProps {
  lang: Locale;
}

const linkClass =
  "inline-flex h-11 min-w-11 items-center justify-center transition-colors duration-350 ease-editorial fine:hover:text-fg md:min-w-0 md:px-1.5";

function Separator() {
  return (
    <span aria-hidden className="hidden md:inline">
      ·
    </span>
  );
}

/**
 * The colophon closes the back cover: one mono line of facts and links, then
 * the nameplate again at cover scale, running off the bottom edge.
 */
export function Colophon({ lang }: ColophonProps) {
  return (
    <footer data-surface="oxblood" className="overflow-hidden">
      <div className="shell">
        <div className="flex flex-col-reverse gap-x-8 gap-y-3 border-t border-rule pt-2 pb-6 font-mono text-label text-soft uppercase md:flex-row md:items-center md:justify-between md:py-3">
          <p className="flex flex-col gap-x-3 gap-y-1 md:flex-row">
            <span>
              © {site.year} <span lang="az">{site.name}</span>
            </span>
            <Separator />
            <span>
              {site.city[lang]}, {site.country[lang]}
            </span>
            <Separator />
            <span>
              {colophon.updated[lang]}{" "}
              <time dateTime={site.lastUpdated}>{site.lastUpdated}</time>
            </span>
          </p>

          <nav
            aria-label={colophon.links[lang]}
            className="-mx-3 flex items-center justify-between gap-x-4 md:mx-0 md:justify-end md:gap-x-6"
          >
            <span role="group" aria-label={colophon.language[lang]} className="flex items-center">
              {locales.map((locale, index) => (
                <span key={locale} className="flex items-center">
                  {index > 0 ? <span aria-hidden>/</span> : null}
                  <Link
                    href={`/${locale}`}
                    hrefLang={locale}
                    lang={locale}
                    aria-label={ui.languageName[locale]}
                    aria-current={locale === lang ? "true" : undefined}
                    className={cn(linkClass, locale === lang && "text-fg")}
                  >
                    {locale.toUpperCase()}
                  </Link>
                </span>
              ))}
            </span>
            <a
              href={contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClass, "px-3")}
            >
              <span lang="en">Instagram</span>
              <span className="sr-only"> ({contactSection.newTab[lang]})</span>
            </a>
            <a href="#top" className={cn(linkClass, "gap-1.5 px-3")}>
              {ui.backToTop[lang]} <span aria-hidden>↑</span>
            </a>
          </nav>
        </div>

        {/* Bookend: the name at full scale, cropped by the page edge. */}
        <div aria-hidden className="@container mt-4 select-none md:mt-6">
          <p className="colophon-nameplate font-display font-light">
            <span lang="az">{site.wordmark}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
