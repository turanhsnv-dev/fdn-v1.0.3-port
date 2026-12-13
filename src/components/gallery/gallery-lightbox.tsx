"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Dialog } from "radix-ui";

import { MediaFrame, PillButton, Slate } from "@/components/primitives";
import type { Aspect } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";

import type { GalleryItem, GalleryLabels } from "./gallery";

interface GalleryLightboxProps {
  items: readonly GalleryItem[];
  labels: GalleryLabels;
  lang: Locale;
  /** Frame to show, or `null` while the lightbox is closed. */
  openIndex: number | null;
  /** Element to focus again once the lightbox has closed. */
  returnFocusRef: RefObject<HTMLElement | null>;
  onClose: () => void;
}

/**
 * The light counterpart of the video lightbox: a solid bone sheet with one
 * enlarged frame, its print credit and a counter. Radix supplies the focus
 * trap, Esc and scroll lock; Embla supplies swipe.
 */
export function GalleryLightbox({
  items,
  labels,
  lang,
  openIndex,
  returnFocusRef,
  onClose,
}: GalleryLightboxProps) {
  return (
    <Dialog.Root
      open={openIndex !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="gallery-overlay fixed inset-0 z-50 bg-bone" />
        <Dialog.Content
          data-surface="bone"
          data-lenis-prevent
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef.current?.focus();
          }}
          className="gallery-panel fixed inset-0 z-50 outline-none"
        >
          {/* Mounted only while open, so every opening starts on the tapped frame. */}
          <LightboxStage
            items={items}
            labels={labels}
            lang={lang}
            startIndex={openIndex ?? 0}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const roundButton =
  "grid size-12 shrink-0 place-items-center rounded-full border border-rule-strong text-fg transition-colors duration-350 ease-editorial fine:hover:border-fg fine:hover:bg-fg fine:hover:text-page";

/** "4:5" → 0.8, for sizing a frame to fit the stage in both directions. */
function ratioOf(aspect: Aspect): number {
  const [width, height] = aspect.split(":").map(Number);
  return width / height;
}

interface LightboxStageProps {
  items: readonly GalleryItem[];
  labels: GalleryLabels;
  lang: Locale;
  startIndex: number;
}

function LightboxStage({ items, labels, lang, startIndex }: LightboxStageProps) {
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(startIndex);
  const [viewportRef, embla] = useEmblaCarousel({ startIndex, loop: true, duration: 20 });

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  const total = items.length;
  const hasSiblings = total > 1;
  // Reduced motion: jump straight to the frame instead of sliding.
  const previous = () => embla?.scrollPrev(Boolean(reducedMotion));
  const next = () => embla?.scrollNext(Boolean(reducedMotion));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  return (
    <div className="flex h-dvh flex-col" onKeyDown={onKeyDown}>
      <header className="gallery-chrome shell flex h-16 shrink-0 items-center justify-between gap-4 md:h-24">
        <p
          aria-live="polite"
          aria-atomic
          className="font-display text-2xl lining-nums tabular-nums"
        >
          {pad2(selected + 1)}
          <span className="text-soft"> / {pad2(total)}</span>
        </p>
        <Dialog.Close asChild>
          <PillButton variant="outline" size="md" className="h-12">
            {labels.close}
            <X aria-hidden strokeWidth={1.25} className="size-4" />
          </PillButton>
        </Dialog.Close>
      </header>

      <div
        ref={viewportRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={labels.title}
        className="gallery-stage min-h-0 flex-1 cursor-grab overflow-hidden active:cursor-grabbing"
      >
        <div className="flex h-full touch-pan-y">
          {items.map((item, index) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${total}`}
              aria-hidden={index !== selected}
              className="grid h-full min-w-0 shrink-0 grow-0 basis-full place-items-center px-[clamp(1.75rem,4vw,4rem)] py-5 [container-type:size]"
            >
              {/*
                As large as the stage allows in both directions at the frame's
                own ratio, leaving room for the credit line beneath it.
              */}
              <figure
                className="w-[min(100cqw,calc((100cqh-var(--credit))*var(--ratio)))] [--credit:3.5rem]"
                style={{ "--ratio": ratioOf(item.aspect) } as CSSProperties}
              >
                <MediaFrame media={item.media} lang={lang} aspect={item.aspect} sizes="100vw" marks>
                  {item.overlay}
                </MediaFrame>
                <figcaption className="h-(--credit) pt-5">
                  <Slate>{item.caption}</Slate>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <footer className="gallery-chrome shell flex min-h-20 shrink-0 items-center justify-between gap-6 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] md:min-h-24">
        <Dialog.Title className="font-mono text-label text-soft uppercase">
          {labels.title}
        </Dialog.Title>
        {hasSiblings ? (
          <div className="flex shrink-0 gap-3">
            <button type="button" aria-label={labels.previous} className={roundButton} onClick={previous}>
              <ArrowLeft aria-hidden strokeWidth={1.25} className="size-5" />
            </button>
            <button type="button" aria-label={labels.next} className={roundButton} onClick={next}>
              <ArrowRight aria-hidden strokeWidth={1.25} className="size-5" />
            </button>
          </div>
        ) : null}
      </footer>
    </div>
  );
}
