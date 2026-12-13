import { pillClass } from "@/components/primitives";
import { chrome } from "@/content/chrome";
import { ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { whatsappHref } from "@/lib/contact";

import { BookingBarFrame } from "./booking-bar-frame";

interface BookingBarProps {
  lang: Locale;
}

const segment =
  "flex h-14 items-center justify-center px-2 text-sm font-medium text-fg";

/**
 * Phone-only bar pinned to the bottom edge: WhatsApp · the booking pill ·
 * measurements. One tap to a conversation from anywhere below the cover.
 */
export function BookingBar({ lang }: BookingBarProps) {
  return (
    <BookingBarFrame label={t(chrome.bar.label, lang)}>
      <ul className="grid grid-cols-[1fr_auto_1fr] items-center px-2">
        <li>
          <a
            href={whatsappHref(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className={segment}
          >
            {t(chrome.bar.whatsapp, lang)}
          </a>
        </li>
        <li>
          {/* The link is the full 56px tap target; the pill is drawn inside it. */}
          <a href="#contact" className="flex h-14 items-center">
            <span className={pillClass({ size: "md", className: "h-10 gap-2.5" })}>
              <span aria-hidden className="size-2 rounded-full bg-oxblood" />
              {t(ui.book, lang)}
            </span>
          </a>
        </li>
        <li>
          <a href="#about" className={segment}>
            {t(chrome.bar.stats, lang)}
          </a>
        </li>
      </ul>
    </BookingBarFrame>
  );
}
