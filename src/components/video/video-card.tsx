"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

import { PlateReveal } from "@/components/motion";
import { MediaFrame, PlayDot, Slate } from "@/components/primitives";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import { MetaLine } from "./meta-line";
import type { VideoEntry } from "./types";

interface VideoCardProps {
  item: VideoEntry;
  lang: Locale;
  /** Verb for screen readers: "Oynat: <title>". */
  playLabel: string;
  onOpen: () => void;
  /** True while this card is the one allowed to play its muted preview. */
  previewActive?: boolean;
  onPointerEnter?: (event: PointerEvent) => void;
  onPointerLeave?: () => void;
  /** Size of the poster frame — the rail decides (equal height or column width). */
  frameClassName: string;
  /** Marks a horizontal film whose poster is cropped to portrait on phones. */
  cropBadge?: boolean;
  /** Look names (collaborations) are set in italic. */
  italicTitle?: boolean;
  /** Delay of the plate reveal in seconds, or `null` to appear without it. */
  revealDelay?: number | null;
  className?: string;
}

const notch = "absolute bg-page px-2.5 py-1.5 text-fg";

/**
 * A film in the strip: poster plate with print slates notched into its
 * corners, the play dot, and a print-style credit below the frame.
 * The title is the button; its hit area is stretched over the whole card.
 */
export function VideoCard({
  item,
  lang,
  playLabel,
  onOpen,
  previewActive = false,
  onPointerEnter,
  onPointerLeave,
  frameClassName,
  cropBadge = false,
  italicTitle = false,
  revealDelay = 0,
  className,
}: VideoCardProps) {
  const frame = (
    <div className="relative size-full overflow-hidden">
      <MediaFrame
        media={item.poster}
        lang={lang}
        aspect="free"
        sizes={item.aspect === "16:9" ? "(min-width: 768px) 70vw, 80vw" : "(min-width: 768px) 25vw, 70vw"}
        className="size-full transition-transform duration-900 ease-editorial fine:group-hover/card:scale-[1.03]"
      />
      {item.preview ? <PreviewVideo src={item.preview} active={previewActive} /> : null}
      <Slate className={cn(notch, "top-0 left-0")}>{item.number}</Slate>
      <Slate className={cn(notch, "top-0 right-0")}>{item.duration}</Slate>
      {cropBadge ? (
        <Slate className={cn(notch, "right-0 bottom-0 md:hidden")}>{item.aspect}</Slate>
      ) : null}
      <PlayDot className="absolute bottom-4 left-4 fine:group-hover/card:scale-110" />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-dot transition-transform duration-900 ease-editorial fine:group-hover/card:scale-x-100"
      />
    </div>
  );

  return (
    <article
      className={cn("group/card relative", className)}
      data-preview-id={item.preview ? item.id : undefined}
      onPointerEnter={item.preview ? onPointerEnter : undefined}
      onPointerLeave={item.preview ? onPointerLeave : undefined}
    >
      {revealDelay === null ? (
        <div className={frameClassName}>{frame}</div>
      ) : (
        <PlateReveal className={frameClassName} delay={revealDelay}>
          {frame}
        </PlateReveal>
      )}
      <div className="mt-4 pr-2">
        <h3 className={cn("font-display text-xl leading-tight md:text-2xl", italicTitle && "italic")}>
          <button
            type="button"
            onClick={onOpen}
            className="text-left outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-dot"
          >
            <span className="sr-only">{playLabel}: </span>
            {item.title}
          </button>
        </h3>
        <MetaLine parts={item.meta} className="mt-2" />
      </div>
    </article>
  );
}

interface PreviewVideoProps {
  src: string;
  active: boolean;
}

/** Muted loop over the poster. It only fades in once frames are really playing. */
export function PreviewVideo({ src, active }: PreviewVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (active) {
      // Autoplay can be refused (Low Power Mode, data saver): the poster stays.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={cn(
        "pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 ease-turn",
        active && playing && "opacity-100",
      )}
    />
  );
}
