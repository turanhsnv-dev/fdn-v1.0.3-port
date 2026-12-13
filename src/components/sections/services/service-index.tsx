import { FadeIn, MaskText, RuleDraw } from "@/components/motion";
import { MediaFrame, Slate } from "@/components/primitives";
import type { Service } from "@/content/services";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";

import { PlateFollower } from "./plate-follower";

interface ServiceIndexProps {
  items: readonly Service[];
  lang: Locale;
  className?: string;
}

/** Seconds between rows as the list draws in. */
const ROW_STAGGER = 0.08;

/**
 * Tablet and desktop: the services as a typeset index. Hovering with a mouse
 * indents the row, sets the dot before its title, quiets the other rows and
 * lets the row's plate trail the pointer.
 */
export function ServiceIndex({ items, lang, className }: ServiceIndexProps) {
  return (
    <PlateFollower
      className={className}
      frames={items.map((item) => (
        <MediaFrame
          key={item.id}
          media={item.media}
          lang={lang}
          aspect="free"
          sizes="240px"
          className="size-full"
        />
      ))}
    >
      <ol className="group/list">
        {items.map((item, index) => {
          const delay = index * ROW_STAGGER;

          return (
            <li
              key={item.id}
              data-follow-index={index}
              className="group/row relative z-10 transition-opacity duration-350 ease-editorial fine:group-hover/list:not-hover:opacity-35"
            >
              <RuleDraw delay={delay} />
              <div className="grid-editorial items-baseline py-7 transition-transform duration-350 ease-editorial lg:py-8 fine:group-hover/row:translate-x-3">
                <span
                  aria-hidden
                  className="col-span-1 font-display text-lede text-soft lining-nums tabular-nums"
                >
                  {pad2(index + 1)}
                </span>
                <div className="relative col-span-7">
                  <span
                    aria-hidden
                    className="absolute top-[calc(var(--text-h2)*0.56)] -left-5 size-2 scale-0 rounded-full bg-dot transition-transform duration-350 ease-editorial fine:group-hover/row:scale-100"
                  />
                  <MaskText
                    as="h3"
                    text={item.title[lang]}
                    delay={delay}
                    className="font-display text-h2"
                  />
                  <FadeIn delay={delay + 0.15} className="mt-2.5">
                    <Slate as="p">{item.format[lang]}</Slate>
                  </FadeIn>
                </div>
                <FadeIn
                  as="p"
                  delay={delay + 0.15}
                  className="col-span-4 text-[0.9375rem] leading-normal text-soft"
                >
                  {item.description[lang]}
                </FadeIn>
              </div>
            </li>
          );
        })}
      </ol>
      <RuleDraw delay={items.length * ROW_STAGGER} />
    </PlateFollower>
  );
}
