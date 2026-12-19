import { FadeIn } from "@/components/motion";
import type { Service } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ServiceCardsProps {
  items: readonly Service[];
  lang: Locale;
  className?: string;
}

/** Seconds between cards as the grid draws in. */
const CARD_STAGGER = 0.07;
/** The first row holds two wide cards; the rest sit three to a row. */
const WIDE_COUNT = 2;

/**
 * The services as a grid of quiet cards: an italic numeral, the format as a
 * small tag, then the title and one sentence. With a mouse, the card under the
 * pointer fills with oxblood from the foot (see `.service-card`).
 */
export function ServiceCards({ items, lang, className }: ServiceCardsProps) {
  return (
    <ol
      className={cn(
        "grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-6",
        className,
      )}
    >
      {items.map((item, index) => {
        const wide = index < WIDE_COUNT;

        return (
          <FadeIn
            as="li"
            key={item.id}
            delay={index * CARD_STAGGER}
            className={cn(
              "md:last:odd:col-span-2",
              wide ? "lg:col-span-3" : "lg:col-span-2 lg:last:odd:col-span-2",
            )}
          >
            <article
              className={cn(
                "service-card flex h-full flex-col justify-between gap-12 p-6 md:p-8",
                wide ? "lg:min-h-88 lg:p-10" : "lg:min-h-80",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden
                  className="font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.8] text-dot italic lining-nums"
                >
                  {pad2(index + 1)}
                </span>
                <span className="rounded-full border border-rule-strong px-3.5 py-1.5 font-mono text-label text-soft uppercase">
                  {item.format[lang]}
                </span>
              </div>

              <div>
                <h3
                  className={cn(
                    "font-display tracking-[-0.01em] text-balance",
                    wide
                      ? "text-[clamp(1.75rem,3vw,2.75rem)]"
                      : "text-[clamp(1.625rem,2.3vw,2.125rem)]",
                    // After the size: tailwind-merge drops a line-height set before it.
                    "leading-[1.1]",
                  )}
                >
                  {item.title[lang]}
                </h3>
                <p className="mt-4 max-w-[44ch] text-[0.9375rem] leading-relaxed text-soft">
                  {item.description[lang]}
                </p>
              </div>
            </article>
          </FadeIn>
        );
      })}
    </ol>
  );
}
