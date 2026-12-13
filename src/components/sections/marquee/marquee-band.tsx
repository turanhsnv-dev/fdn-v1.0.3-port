import type { CSSProperties } from "react";

import { FadeIn, RuleDraw } from "@/components/motion";
import { Slate } from "@/components/primitives";
import { marquee } from "@/content/marquee";
import { ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

import { MarqueePlayback } from "./marquee-playback";

const TITLE_ID = "marquee-title";

/**
 * Each half of the track must be wider than any screen, or the loop would
 * show a gap. Twelve h1-size words are wider than a 4K display.
 */
const MIN_ITEMS_PER_HALF = 12;

interface MarqueeItem {
  label: string;
  lang?: "en";
}

interface MarqueeBandProps {
  lang: Locale;
}

/**
 * The one moving band on the page: the fields she works in — or, once the
 * content file has them, the brands she has worked with — at headline size
 * between two hairlines.
 */
export function MarqueeBand({ lang }: MarqueeBandProps) {
  const hasBrands = marquee.brands.length > 0;
  const items: MarqueeItem[] = hasBrands
    ? marquee.brands.map((brand) => ({ label: brand.name, lang: brand.lang }))
    : marquee.fields.map((field) => ({ label: t(field, lang) }));
  const heading = t(hasBrands ? marquee.heading.brands : marquee.heading.fields, lang);

  /*
   * Roman and italic alternate along the whole track. With an odd number of
   * items the pattern only repeats every second list, so lists are laid out
   * in such periods; the track is two identical halves and loops by -50%.
   */
  const period = items.length % 2 === 0 ? 1 : 2;
  const listsPerHalf =
    period * Math.ceil(MIN_ITEMS_PER_HALF / (items.length * period));
  const listCount = listsPerHalf * 2;
  const trackStyle = {
    "--marquee-items": listsPerHalf * items.length,
  } as CSSProperties;

  return (
    <section aria-labelledby={TITLE_ID} className="marquee">
      <RuleDraw className="bg-rule-strong" />
      <MarqueePlayback
        pauseLabel={t(ui.pause, lang)}
        resumeLabel={t(ui.resume, lang)}
        heading={
          <FadeIn className="flex min-w-0 items-baseline gap-3">
            <h2 id={TITLE_ID} className="text-label">
              <Slate className="text-fg">{heading}</Slate>
            </h2>
            <span aria-hidden className="text-label">
              <Slate>{pad2(items.length)}</Slate>
            </span>
          </FadeIn>
        }
      >
        <FadeIn delay={0.1}>
          <div className="marquee__viewport pt-3 pb-10 md:pt-4 md:pb-14">
            <div className="marquee__track" style={trackStyle}>
              {Array.from({ length: listCount }, (_, listIndex) => (
                <ul
                  key={listIndex}
                  aria-hidden={listIndex > 0 ? true : undefined}
                  className="marquee__list font-display text-h1"
                >
                  {items.map((item, itemIndex) => (
                    <li
                      key={`${item.label}-${itemIndex}`}
                      className={cn(
                        "marquee__item",
                        (listIndex * items.length + itemIndex) % 2 === 1 && "italic",
                      )}
                    >
                      <span lang={item.lang} className={cn(hasBrands && "uppercase")}>
                        {item.label}
                      </span>
                      <span aria-hidden className="marquee__dot bg-dot" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </FadeIn>
      </MarqueePlayback>
      <RuleDraw className="bg-rule-strong" />
    </section>
  );
}
