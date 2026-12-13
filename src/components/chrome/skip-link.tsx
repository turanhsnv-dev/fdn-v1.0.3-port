import { pillClass } from "@/components/primitives";
import { ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";

interface SkipLinkProps {
  lang: Locale;
}

/** First tab stop on the page: parked above the viewport until it is focused. */
export function SkipLink({ lang }: SkipLinkProps) {
  return (
    <a
      href="#main"
      className={pillClass({
        size: "md",
        className:
          "fixed top-3 left-3 z-110 -translate-y-[200%] focus-visible:translate-y-0",
      })}
    >
      {t(ui.skipToContent, lang)}
    </a>
  );
}
