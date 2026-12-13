"use client";

import { createContext, use, useRef, useState, type ReactNode } from "react";

import type { Aspect, Still } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import { GalleryLightbox } from "./gallery-lightbox";

export interface GalleryItem {
  id: string;
  media: Still;
  aspect: Aspect;
  /** Print credit shown under the enlarged frame, already localized. */
  caption: string;
  /** Optional layer drawn over the frame (e.g. a placeholder's crosshair). */
  overlay?: ReactNode;
}

/** Interface copy, already resolved to the active language. */
export interface GalleryLabels {
  /** Accessible name of the dialog, also printed in its header. */
  title: string;
  close: string;
  previous: string;
  next: string;
}

type OpenGallery = (index: number, trigger: HTMLElement) => void;

const GalleryContext = createContext<OpenGallery | null>(null);

interface GalleryProps {
  items: readonly GalleryItem[];
  labels: GalleryLabels;
  lang: Locale;
  /** The frames on the page; wrap each one in a `GalleryTrigger`. */
  children: ReactNode;
}

/**
 * Owns one set of stills and the lightbox that enlarges them. Server-rendered
 * frames go in as children and open it through `GalleryTrigger`.
 */
export function Gallery({ items, labels, lang, children }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  // The button that opened the lightbox gets the focus back when it closes.
  const triggerRef = useRef<HTMLElement | null>(null);

  const open: OpenGallery = (index, trigger) => {
    triggerRef.current = trigger;
    setOpenIndex(index);
  };

  return (
    <GalleryContext value={open}>
      {children}
      <GalleryLightbox
        items={items}
        labels={labels}
        lang={lang}
        openIndex={openIndex}
        returnFocusRef={triggerRef}
        onClose={() => setOpenIndex(null)}
      />
    </GalleryContext>
  );
}

interface GalleryTriggerProps {
  /** Position of the frame to open, in the gallery's `items`. */
  index: number;
  /** Accessible name; omit when the visible children already describe it. */
  label?: string;
  className?: string;
  children: ReactNode;
}

/** A real button that opens the surrounding gallery at one frame. */
export function GalleryTrigger({ index, label, className, children }: GalleryTriggerProps) {
  const open = use(GalleryContext);
  if (!open) throw new Error("GalleryTrigger must be rendered inside <Gallery>.");

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      className={cn("cursor-zoom-in text-left", className)}
      onClick={(event) => open(index, event.currentTarget)}
    >
      {children}
    </button>
  );
}
