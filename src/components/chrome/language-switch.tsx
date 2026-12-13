import { Fragment } from "react";
import Link from "next/link";

import { ui } from "@/content/site";
import { locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitchProps {
  lang: Locale;
  /** Accessible name of the group, already in the active language. */
  label: string;
  /** Called when a language is picked (the mobile menu closes itself). */
  onSelect?: () => void;
  className?: string;
}

/** `AZ / EN` — the current edition carries the dot. */
export function LanguageSwitch({
  lang,
  label,
  onSelect,
  className,
}: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex items-center font-mono text-label", className)}
    >
      {locales.map((locale, index) => {
        const code = locale.toUpperCase();
        const current = locale === lang;

        return (
          <Fragment key={locale}>
            {index > 0 ? (
              <span aria-hidden className="-mx-1 text-soft">
                /
              </span>
            ) : null}
            <Link
              href={`/${locale}`}
              hrefLang={locale}
              lang={locale}
              scroll={false}
              aria-current={current ? "true" : undefined}
              aria-label={`${code} — ${ui.languageName[locale]}`}
              onClick={onSelect}
              className={cn(
                "relative inline-flex h-11 min-w-11 items-center justify-center pl-[0.08em] transition-colors duration-350 ease-editorial",
                current
                  ? "text-fg after:absolute after:bottom-2 after:left-1/2 after:size-[3px] after:-translate-x-1/2 after:rounded-full after:bg-dot"
                  : "text-soft fine:hover:text-fg",
              )}
            >
              {code}
            </Link>
          </Fragment>
        );
      })}
    </div>
  );
}
