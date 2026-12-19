import { GalleryTrigger } from "@/components/gallery";
import { PlateReveal } from "@/components/motion";
import { MediaFrame } from "@/components/primitives";
import type { LookbookFrame as Frame } from "@/content/lookbook";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";

interface LookbookFrameProps {
  frame: Frame;
  /** Position in the gallery. */
  index: number;
  /** Category, already in the visitor's language. */
  category: string;
  /** Accessible name of the button that enlarges the frame. */
  openLabel: string;
  /** Delay of the reveal, so a row develops left to right. */
  delay: number;
  lang: Locale;
}

/**
 * One photograph in the grid: a rounded 3:4 tile with its number and category
 * set into the foot of the picture. Hover brings the photo in closer.
 */
export function LookbookFrame({
  frame,
  index,
  category,
  openLabel,
  delay,
  lang,
}: LookbookFrameProps) {
  return (
    <figure className="lookbook-tile group/tile">
      <PlateReveal
        delay={delay}
        className="overflow-hidden rounded-[1.125rem] md:rounded-[1.5rem]"
      >
        <GalleryTrigger
          index={index}
          label={openLabel}
          className="relative block w-full"
        >
          <MediaFrame
            media={frame.media}
            lang={lang}
            aspect="3:4"
            sizes="(min-width: 64rem) 24vw, 46vw"
            className="lookbook-frame__media"
          />
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-darkroom/70 to-transparent"
          />
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-paper md:p-5">
            <span
              aria-hidden
              className="font-display text-2xl italic leading-none md:text-4xl"
            >
              {pad2(index + 1)}
            </span>
            <span className="font-mono text-[0.625rem] tracking-[0.18em] uppercase md:text-[0.6875rem]">
              {category}
            </span>
          </span>
        </GalleryTrigger>
      </PlateReveal>
    </figure>
  );
}
