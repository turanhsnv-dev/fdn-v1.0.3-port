import {
  Gallery,
  GalleryTrigger,
  type GalleryItem,
} from "@/components/gallery";
import { FadeIn, RuleDraw } from "@/components/motion";
import { SectionTitle, Slate, pillClass } from "@/components/primitives";
import { lookbook, type LookbookFrame as Frame } from "@/content/lookbook";
import { ui } from "@/content/site";
import { categoryLabels } from "@/content/types";
import { t, type Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";

import { LookbookFrame } from "./lookbook-frame";

/** Frames shown in the grid; the rest open from "View all". */
const GRID_COUNT = 8;

const CAPTION_SEPARATOR = " · ";

/** ["03 — Kampaniya", "Foto: —"] — joined with a middle dot when printed. */
function captionParts(frame: Frame, index: number, lang: Locale): string[] {
  const { photographer, stylist } = frame.credit ?? {};
  const parts = [
    `${pad2(index + 1)} — ${t(categoryLabels[frame.category], lang)}`,
    `${t(lookbook.creditLabels.photographer, lang)}: ${photographer ?? "—"}`,
  ];
  if (stylist)
    parts.push(`${t(lookbook.creditLabels.stylist, lang)}: ${stylist}`);
  return parts;
}

interface LookbookProps {
  lang: Locale;
}

/** Photo portfolio: a tidy grid of tiles that opens into the full gallery. */
export function Lookbook({ lang }: LookbookProps) {
  const { frames } = lookbook;
  const total = frames.length;
  const captions = frames.map((frame, index) =>
    captionParts(frame, index, lang),
  );
  const categoryCount = new Set(frames.map((frame) => frame.category)).size;

  const items: GalleryItem[] = frames.map((frame, index) => ({
    id: frame.id,
    media: frame.media,
    aspect: frame.aspect,
    caption: captions[index].join(CAPTION_SEPARATOR),
  }));

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="section-y overflow-x-clip"
    >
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
              {pad2(total)} {t(lookbook.frameUnit, lang)} ·{" "}
              {pad2(categoryCount)} {t(lookbook.categoryUnit, lang)}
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
          {/* Two columns on phones, four from tablets up; every other column steps down. */}
          <div className="lookbook-grid mt-10 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
            {frames.slice(0, GRID_COUNT).map((frame, index) => (
              <LookbookFrame
                key={frame.id}
                frame={frame}
                index={index}
                category={t(categoryLabels[frame.category], lang)}
                openLabel={`${t(lookbook.openFrame, lang)}: ${items[index].caption}`}
                delay={(index % 4) * 0.08}
                lang={lang}
              />
            ))}
          </div>

          {total > GRID_COUNT ? (
            <FadeIn className="mt-12 flex justify-center">
              <GalleryTrigger
                index={GRID_COUNT}
                className={pillClass({
                  variant: "outline",
                  className: "cursor-pointer",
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
