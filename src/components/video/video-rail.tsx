"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

import { RoundButton } from "./round-button";
import type { VideoEntry, VideoLabels } from "./types";
import { usePreview } from "./use-preview";
import { VideoCard } from "./video-card";
import { VideoLightbox } from "./video-lightbox";

type RailLayout = "strip" | "stagger";
type Embla = UseEmblaCarouselType[1];

interface VideoRailProps {
  items: VideoEntry[];
  lang: Locale;
  labels: VideoLabels;
  /** Accessible name of the rail. */
  label: string;
  /**
   * `strip`: equal-height film strip, each frame at its true aspect.
   * `stagger`: a 9:16 rail on phones that settles into a staggered row from 1024px.
   */
  layout?: RailLayout;
  italicTitles?: boolean;
  /** Reveal the plates as they enter (off when the rail is swapped by a filter). */
  reveal?: boolean;
}

/** From here up the staggered layout is a plain grid and Embla stands down. */
const STAGGER_STATIC_FROM = "(min-width: 64rem)";

const card: Record<RailLayout, { slide: (item: VideoEntry) => string; frame: string }> = {
  strip: {
    slide: (item) => (item.aspect === "16:9" ? "film-strip-wide" : "film-strip-tall"),
    frame: "h-(--strip-h)",
  },
  stagger: {
    slide: () =>
      "w-[70vw] max-w-80 lg:w-auto lg:max-w-none lg:nth-[2]:mt-12 lg:nth-[3]:mt-24",
    frame: "aspect-9/16",
  },
};

function useRailPosition(embla: Embla) {
  const subscribe = (onChange: () => void) => {
    if (!embla) return () => {};
    embla.on("select", onChange).on("reInit", onChange);
    return () => {
      embla.off("select", onChange).off("reInit", onChange);
    };
  };

  return {
    ready: Boolean(embla),
    selected: useSyncExternalStore(subscribe, () => embla?.selectedScrollSnap() ?? 0, () => 0),
    canPrevious: useSyncExternalStore(subscribe, () => embla?.canScrollPrev() ?? false, () => false),
    canNext: useSyncExternalStore(subscribe, () => embla?.canScrollNext() ?? false, () => false),
  };
}

/**
 * A draggable rail of film cards with its own lightbox. Shared by the
 * darkroom works strip and the creative collaborations.
 */
export function VideoRail({
  items,
  lang,
  labels,
  label,
  layout = "strip",
  italicTitles = false,
  reveal = true,
}: VideoRailProps) {
  const root = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [viewport, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    breakpoints:
      layout === "stagger" ? { [STAGGER_STATIC_FROM]: { active: false } } : undefined,
  });
  const { ready, selected, canPrevious, canNext } = useRailPosition(embla);
  const preview = usePreview(root, items.some((item) => item.preview));

  const total = items.length;
  // Trailing cards share the last snap, so the end of the rail counts as the last card.
  const position = !ready || canNext ? selected + 1 : total;
  const { slide, frame } = card[layout];

  return (
    <div ref={root} role="region" aria-label={label}>
      <div
        ref={viewport}
        className={cn("rail-bleed overflow-hidden", layout === "stagger" && "lg:px-0")}
      >
        <ul
          className={cn(
            "flex touch-pan-y gap-3 md:gap-6",
            layout === "stagger" && "lg:grid lg:grid-cols-3",
          )}
        >
          {items.map((item, index) => {
            const handlers = preview.hoverHandlers(item.id);

            return (
              <li key={item.id} className={cn("min-w-0 shrink-0 grow-0", slide(item))}>
                <VideoCard
                  item={item}
                  lang={lang}
                  playLabel={labels.play}
                  onOpen={() => setOpenIndex(index)}
                  // One preview at a time, and none behind the open lightbox.
                  previewActive={openIndex === null && preview.activeId === item.id}
                  onPointerEnter={handlers.onPointerEnter}
                  onPointerLeave={handlers.onPointerLeave}
                  frameClassName={frame}
                  cropBadge={layout === "strip" && item.aspect === "16:9"}
                  italicTitle={italicTitles}
                  revealDelay={reveal ? Math.min(index, 3) * 0.08 : null}
                />
              </li>
            );
          })}
        </ul>
      </div>

      <div
        className={cn(
          "shell mt-8 flex items-center gap-5 md:mt-10 md:gap-8",
          layout === "stagger" && "lg:hidden",
        )}
      >
        <p className="font-display text-xl tabular-nums lining-nums">
          {pad2(position)}
          <span className="text-soft"> / {pad2(total)}</span>
        </p>
        <span aria-hidden className="relative h-px flex-1 bg-rule">
          <span
            className="absolute inset-0 origin-left bg-fg transition-transform duration-350 ease-editorial"
            style={{ transform: `scaleX(${position / total})` }}
          />
        </span>
        <div className="hidden gap-3 md:flex">
          <RoundButton
            label={labels.previous}
            disabled={!canPrevious}
            onClick={() => embla?.scrollPrev()}
          >
            <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
          </RoundButton>
          <RoundButton
            label={labels.next}
            disabled={!canNext}
            onClick={() => embla?.scrollNext()}
          >
            <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
          </RoundButton>
        </div>
      </div>

      <VideoLightbox
        items={items}
        index={openIndex}
        onIndexChange={setOpenIndex}
        lang={lang}
        labels={labels}
        italicTitles={italicTitles}
      />
    </div>
  );
}
