import { Gallery, GalleryTrigger, type GalleryItem } from "@/components/gallery";
import { FadeIn, RuleDraw } from "@/components/motion";
import { SectionTitle, Slate, pillClass } from "@/components/primitives";
import { lookbook, type LookbookFrame as Frame } from "@/content/lookbook";
import { ui } from "@/content/site";
import { categoryLabels } from "@/content/types";
import { t, type Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

import { LookbookFrame } from "./lookbook-frame";
import { MOBILE_FRAME_COUNT, SLOT_COUNT, SPREADS } from "./spreads";

const CAPTION_SEPARATOR = " · ";

/** ["03 — Kampaniya", "Foto: —"] — joined with a middle dot when printed. */
function captionParts(frame: Frame, index: number, lang: Locale): string[] {
  const { photographer, stylist } = frame.credit ?? {};
  const parts = [
    `${pad2(index + 1)} — ${t(categoryLabels[frame.category], lang)}`,
    `${t(lookbook.creditLabels.photographer, lang)}: ${photographer ?? "—"}`,
  ];
  if (stylist) parts.push(`${t(lookbook.creditLabels.stylist, lang)}: ${stylist}`);
  return parts;
}

interface LookbookProps {
  lang: Locale;
}

/** Photo portfolio, laid out as three composed magazine spreads. */
export function Lookbook({ lang }: LookbookProps) {
  const { frames } = lookbook;
  const total = frames.length;
  const captions = frames.map((frame, index) => captionParts(frame, index, lang));
  const categoryCount = new Set(frames.map((frame) => frame.category)).size;

  const items: GalleryItem[] = frames.map((frame, index) => ({
    id: frame.id,
    media: frame.media,
    aspect: frame.aspect,
    caption: captions[index].join(CAPTION_SEPARATOR),
  }));

  // Slot → index of the frame poured into it.
  const spreads = SPREADS.map((slots, spreadIndex) => {
    const offset = SPREADS.slice(0, spreadIndex).reduce((sum, spread) => sum + spread.length, 0);
    return slots
      .map((slot, slotIndex) => ({ slot, index: offset + slotIndex }))
      .filter(({ index }) => index < total);
  }).filter((spread) => spread.length > 0);

  const hasMoreOnMobile = total > MOBILE_FRAME_COUNT;
  const hasMoreOnDesktop = total > SLOT_COUNT;

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section-y overflow-x-clip">
      <div className="shell">
        <header className="grid-editorial items-end gap-y-6">
          <SectionTitle
            id="portfolio-title"
            text={t(lookbook.title, lang)}
            className="col-span-full md:col-span-7"
          />
          <FadeIn className="col-span-full space-y-4 md:col-span-4 md:col-start-9 md:pb-3">
            <p className="max-w-[36ch] text-soft">{t(lookbook.lede, lang)}</p>
            <Slate as="p">
              {pad2(total)} {t(lookbook.frameUnit, lang)} · {pad2(categoryCount)}{" "}
              {t(lookbook.categoryUnit, lang)}
            </Slate>
          </FadeIn>
        </header>
        <RuleDraw className="mt-8 md:mt-12" />

        <Gallery
          items={items}
          lang={lang}
          labels={{
            title: t(lookbook.galleryTitle, lang),
            close: t(ui.close, lang),
            previous: t(ui.previous, lang),
            next: t(ui.next, lang),
          }}
        >
          <div className="mt-12 flex flex-col gap-y-14 md:mt-24 md:gap-y-[clamp(6rem,11vw,10rem)]">
            {spreads.map((spread) => (
              <div
                key={spread[0].index}
                className="@container flex flex-col gap-y-14 md:grid md:grid-cols-12 md:items-start md:gap-x-6 md:gap-y-0"
              >
                {spread.map(({ slot, index }) => (
                  <LookbookFrame
                    key={frames[index].id}
                    frame={frames[index]}
                    slot={slot}
                    index={index}
                    caption={captions[index]}
                    openLabel={`${t(lookbook.openFrame, lang)}: ${items[index].caption}`}
                    hiddenOnMobile={index >= MOBILE_FRAME_COUNT}
                    lang={lang}
                  />
                ))}
              </div>
            ))}
          </div>

          {hasMoreOnMobile ? (
            <FadeIn
              className={cn(
                "mt-14 md:mt-24 md:flex md:justify-end",
                !hasMoreOnDesktop && "md:hidden",
              )}
            >
              {/* Opens on the first frame the page itself does not show. */}
              <GalleryTrigger
                index={hasMoreOnDesktop ? SLOT_COUNT : MOBILE_FRAME_COUNT}
                className={pillClass({
                  variant: "outline",
                  className: "w-full cursor-pointer md:w-auto",
                })}
              >
                {t(lookbook.viewAll, lang)} ({total})<span aria-hidden>→</span>
              </GalleryTrigger>
            </FadeIn>
          ) : null}
        </Gallery>
      </div>
    </section>
  );
}
