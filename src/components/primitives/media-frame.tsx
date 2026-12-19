import type { ReactNode } from "react";
import Image from "next/image";

import type { Aspect, Still } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import { Plate } from "./plate";

export const aspectClass: Record<Aspect, string> = {
  "9:16": "aspect-9/16",
  "16:9": "aspect-video",
  "4:5": "aspect-4/5",
  "3:4": "aspect-3/4",
  "1:1": "aspect-square",
};

interface MediaFrameProps {
  media: Still;
  lang: Locale;
  /** Fixed ratio, or "free" when the parent decides the height. */
  aspect?: Aspect | "free";
  /** `sizes` for the real image, e.g. "(min-width: 768px) 40vw, 100vw". */
  sizes?: string;
  /** Only for the one image that is the page's largest paint (the cover). */
  preload?: boolean;
  /** Image quality (one of the configured `images.qualities`); the cover gets 90 on its own. */
  quality?: 75 | 90;
  /** Print crop marks outside the corners. */
  marks?: boolean;
  /** Animate the placeholder's light. */
  drift?: boolean;
  className?: string;
  /** Overlays: slates, play dots, badges. */
  children?: ReactNode;
}

/**
 * The single way to put a still on the page. Renders the real image when the
 * content file has one, otherwise its placeholder plate — same box either way,
 * so swapping in photos later causes no layout shift.
 */
export function MediaFrame({
  media,
  lang,
  aspect = "4:5",
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload = false,
  quality,
  marks = false,
  drift = false,
  className,
  children,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative",
        aspect !== "free" && aspectClass[aspect],
        className,
      )}
    >
      {media.kind === "image" ? (
        <div className="absolute inset-0 overflow-hidden bg-vellum">
          <Image
            src={media.src}
            alt={media.alt[lang]}
            fill
            sizes={sizes}
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            // The cover is shown large: give it the higher of the two configured qualities.
            quality={quality ?? (preload ? 90 : undefined)}
            className="object-cover"
            style={media.focal ? { objectPosition: media.focal } : undefined}
          />
        </div>
      ) : (
        <Plate
          tone={media.tone}
          glyph={media.glyph}
          crop={media.crop}
          drift={drift}
          className="absolute inset-0"
        />
      )}
      {marks ? <CropMarks /> : null}
      {children}
    </div>
  );
}

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/** Four print crop marks around the nearest positioned ancestor. */
export function CropMarks() {
  return (
    <>
      {CORNERS.map((corner) => (
        <span key={corner} aria-hidden className="crop-mark" data-corner={corner} />
      ))}
    </>
  );
}
