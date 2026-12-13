"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Dialog } from "radix-ui";

import { CropMarks, Slate, pillClass } from "@/components/primitives";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

import { MetaLine } from "./meta-line";
import { RoundButton } from "./round-button";
import type { VideoEntry, VideoLabels } from "./types";
import { VideoPlayer } from "./video-player";

interface VideoLightboxProps {
  items: VideoEntry[];
  /** Index of the open film, or `null` when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
  lang: Locale;
  labels: VideoLabels;
  /** Look names (collaborations) are set in italic. */
  italicTitles?: boolean;
}

const SWIPE_SIDEWAYS_PX = 60;
const SWIPE_DOWN_PX = 120;

/**
 * The one video lightbox of the site: a darkroom dialog whose frame opens like
 * a shutter. Radix handles the focus trap, Esc and scroll lock; ← / → and
 * sideways swipes step through the films, a swipe down closes.
 */
export function VideoLightbox({
  items,
  index,
  onIndexChange,
  lang,
  labels,
  italicTitles = false,
}: VideoLightboxProps) {
  // Keep showing the last film while the dialog fades out.
  const [lastIndex, setLastIndex] = useState(0);
  if (index !== null && index !== lastIndex) setLastIndex(index);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const current = Math.min(index ?? lastIndex, items.length - 1);
  const item = items.at(current);
  if (!item) return null;

  const many = items.length > 1;
  const portrait = item.aspect === "9:16";
  const close = () => onIndexChange(null);
  const step = (by: number) => {
    if (many) onIndexChange((current + by + items.length) % items.length);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    // A focused <video> uses the arrow keys to seek.
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches.length === 1 ? event.touches[0] : null;
    const onPlayer = event.target instanceof HTMLVideoElement;
    touchStart.current = touch && !onPlayer ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const from = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!from || !touch) return;

    const dx = touch.clientX - from.x;
    const dy = touch.clientY - from.y;
    const sideways = Math.abs(dx) > Math.abs(dy) * 1.5;
    const downwards = dy > Math.abs(dx) * 1.5;

    if (sideways && Math.abs(dx) > SWIPE_SIDEWAYS_PX) {
      step(dx < 0 ? 1 : -1);
    } else if (downwards && dy > SWIPE_DOWN_PX && event.currentTarget.scrollTop <= 0) {
      close();
    }
  };

  return (
    <Dialog.Root
      open={index !== null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="video-lightbox-overlay fixed inset-0 z-50 bg-darkroom/98" />
        {/* The overlay is the backdrop, so the darkroom surface itself stays clear. */}
        <Dialog.Content
          data-surface="darkroom"
          data-lenis-prevent
          aria-describedby={undefined}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="video-lightbox fixed inset-0 z-50 overflow-x-hidden overflow-y-auto overscroll-contain bg-transparent outline-none"
        >
          <div className="flex min-h-full flex-col">
            <div className="video-lightbox-chrome flex h-18 shrink-0 items-center justify-between px-5 md:h-24 md:px-10">
              {many ? (
                <p className="font-display text-xl tabular-nums lining-nums">
                  {pad2(current + 1)}
                  <span className="text-soft"> / {pad2(items.length)}</span>
                </p>
              ) : (
                <span />
              )}
              <Dialog.Close className={pillClass({ variant: "outline", size: "md", className: "h-12" })}>
                {labels.close}
                <X aria-hidden className="size-4" strokeWidth={1.5} />
              </Dialog.Close>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center px-[4vw] py-2">
              <div
                className={cn(
                  "flex flex-col gap-5",
                  portrait && "lg:flex-row lg:items-end lg:gap-12",
                )}
              >
                <div className="video-lightbox-frame relative shrink-0" data-aspect={item.aspect}>
                  <div key={item.id} className="video-lightbox-shutter size-full overflow-hidden">
                    <VideoPlayer item={item} lang={lang} labels={labels} />
                  </div>
                  <CropMarks />
                </div>

                <div
                  className={cn(
                    "video-lightbox-chrome w-0 min-w-full",
                    portrait
                      ? "lg:w-80 lg:min-w-0 lg:pb-1"
                      : "lg:flex lg:items-start lg:justify-between lg:gap-16",
                  )}
                >
                  <div>
                    {item.byline ? (
                      <Slate as="p">
                        <span lang={item.byline.lang}>{item.byline.text}</span>
                      </Slate>
                    ) : null}
                    <Dialog.Title
                      className={cn("mt-2 font-display text-h2", italicTitles && "italic")}
                    >
                      {item.title}
                    </Dialog.Title>
                    <MetaLine parts={item.meta} className="mt-3" />
                  </div>
                  {item.credits.length > 0 ? (
                    <dl className={cn("mt-5 border-t", !portrait && "lg:mt-1 lg:w-80 lg:shrink-0")}>
                      {item.credits.map((credit) => (
                        <div
                          key={credit.label}
                          className="flex items-baseline justify-between gap-6 border-b py-2.5"
                        >
                          <Slate as="dt">{credit.label}</Slate>
                          <dd className="text-sm">{credit.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="video-lightbox-chrome flex h-20 shrink-0 items-center justify-end gap-3 px-5 md:h-24 md:px-10">
              {many ? (
                <>
                  <RoundButton label={labels.previous} onClick={() => step(-1)}>
                    <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
                  </RoundButton>
                  <RoundButton label={labels.next} onClick={() => step(1)}>
                    <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
                  </RoundButton>
                </>
              ) : null}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
