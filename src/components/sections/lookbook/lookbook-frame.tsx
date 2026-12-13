import { Fragment } from "react";

import { GalleryTrigger } from "@/components/gallery";
import { PlateReveal } from "@/components/motion";
import { CropMarks, MediaFrame, Slate } from "@/components/primitives";
import type { LookbookFrame as Frame } from "@/content/lookbook";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import type { FrameSlot } from "./spreads";

/** Same fluid margin as `shell`, so a frame can break out of it on phones. */
const BLEED = "max-md:-mx-[clamp(1.25rem,4vw,4rem)]";
const BLEED_CAPTION = "max-md:px-[clamp(1.25rem,4vw,4rem)]";

const mobilePlacement: Record<FrameSlot["mobile"], string> = {
  bleed: BLEED,
  "inset-left": "max-md:mr-[20%]",
  "inset-right": "max-md:ml-[20%]",
};

interface LookbookFrameProps {
  frame: Frame;
  slot: FrameSlot;
  /** Position in the gallery. */
  index: number;
  /** Credit line in parts, e.g. ["03 — Kampaniya", "Foto: —"]; it only wraps between them. */
  caption: readonly string[];
  /** Accessible name of the button that enlarges the frame. */
  openLabel: string;
  hiddenOnMobile: boolean;
  lang: Locale;
}

/** One lookbook photograph: a button that enlarges it, with its print credit. */
export function LookbookFrame({
  frame,
  slot,
  index,
  caption,
  openLabel,
  hiddenOnMobile,
  lang,
}: LookbookFrameProps) {
  const bleeds = slot.mobile === "bleed";

  return (
    <figure
      className={cn(slot.place, mobilePlacement[slot.mobile], hiddenOnMobile && "max-md:hidden")}
    >
      <div className="lookbook-frame relative">
        <GalleryTrigger index={index} label={openLabel} className="block w-full">
          <PlateReveal>
            <MediaFrame
              media={frame.media}
              lang={lang}
              aspect={frame.aspect}
              sizes={slot.sizes}
              className="lookbook-frame__media"
            />
          </PlateReveal>
        </GalleryTrigger>
        {/* Desktop only: on phones the marks would crowd the screen edge. */}
        {slot.overlaps ? null : (
          <div className="hidden md:contents">
            <CropMarks />
          </div>
        )}
      </div>
      <figcaption
        className={cn("mt-3 md:mt-4", bleeds && BLEED_CAPTION, slot.captionEnd && "md:text-right")}
      >
        <Slate>
          {caption.map((part, partIndex) => (
            <Fragment key={part}>
              {partIndex > 0 ? " " : null}
              <span className="whitespace-nowrap">
                {partIndex > 0 ? "· " : null}
                {part}
              </span>
            </Fragment>
          ))}
        </Slate>
      </figcaption>
    </figure>
  );
}
