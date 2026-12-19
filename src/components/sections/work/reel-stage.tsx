"use client";

import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { MediaFrame, PlayDot, Slate } from "@/components/primitives";
import {
  MetaLine,
  PreviewVideo,
  RoundButton,
  VideoLightbox,
  type VideoEntry,
  type VideoLabels,
} from "@/components/video";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface ReelStageProps {
  /** The showreel first, then the films. */
  entries: VideoEntry[];
  lang: Locale;
  labels: VideoLabels;
  /** Accessible name of the centre frame: "Showreel-ə bax". */
  action: string;
  /** Caption under the title: "Səsli bax". */
  hint: string;
}

/** Frames further than this from the centre are tucked away. */
const REACH = 2;

/**
 * The film carousel, built for vertical film. Five tall frames: the one in the
 * middle is large and plays; the others are dimmed — tap one, swipe, or use
 * the arrows to bring it to the middle. The row loops: it never runs out. Positions are CSS (see `.reel-card`).
 */
export function ReelStage({
  entries,
  lang,
  labels,
  action,
  hint,
}: ReelStageProps) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const count = entries.length;
  const go = (to: number) => setActive(((to % count) + count) % count);
  const current = entries[active];

  const onPointerDown = (event: PointerEvent) => {
    drag.current = { x: event.clientX, moved: false };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 48) {
      start.moved = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <div id="reel" className="reel-feature relative isolate overflow-hidden">
      <div aria-hidden className="reel-glow absolute inset-0 -z-10">
        <MediaFrame
          media={current.poster}
          lang={lang}
          aspect="free"
          sizes="30vw"
          className="size-full scale-125 blur-3xl saturate-150"
        />
      </div>

      <div
        className="reel-wall"
        role="group"
        aria-roledescription="carousel"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(active + 1);
          if (event.key === "ArrowLeft") go(active - 1);
        }}
      >
        {entries.map((entry, index) => {
          // Shortest way round the loop, so there are always frames on both sides.
          const half = Math.floor(count / 2);
          const offset =
            ((((index - active) % count) + count + half) % count) - half;
          const centre = offset === 0;
          return (
            <div
              key={entry.id}
              className="reel-card"
              data-o={Math.abs(offset) <= REACH ? offset : "far"}
            >
              <MediaFrame
                media={entry.poster}
                lang={lang}
                aspect="free"
                sizes="(min-width: 768px) 30vw, 78vw"
                className="size-full"
              />
              {entry.preview ? (
                <PreviewVideo src={entry.preview} active={centre && !open} />
              ) : null}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-darkroom/60 to-transparent"
              />
              {centre ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px bg-rouge"
                />
              ) : null}
              <button
                type="button"
                tabIndex={Math.abs(offset) <= REACH ? 0 : -1}
                onClick={() => {
                  if (centre) setOpen(true);
                  else if (!drag.current?.moved) go(index);
                }}
                aria-label={
                  centre ? `${action} · ${entry.duration}` : entry.title
                }
                aria-current={centre || undefined}
                className="group/reel absolute inset-0 grid place-items-end justify-items-center pb-8 -outline-offset-4"
              >
                {centre ? (
                  <PlayDot
                    size="lg"
                    tone="ivory"
                    className="fine:group-hover/reel:scale-110"
                  />
                ) : null}
              </button>
            </div>
          );
        })}
      </div>

      <div className="shell reel-copy">
        <div className="reel-controls">
          <RoundButton label={labels.previous} onClick={() => go(active - 1)}>
            <ChevronLeft aria-hidden className="size-5" />
          </RoundButton>
          <div aria-live="polite" className="min-w-0">
            <MetaLine as="p" parts={current.slate} className="text-soft" />
            <p className="mt-3 font-display text-h1 text-balance">
              {current.title}
            </p>
            <Slate as="p" className={cn("mt-3 text-soft")}>
              {hint} · {current.duration}
            </Slate>
          </div>
          <RoundButton label={labels.next} onClick={() => go(active + 1)}>
            <ChevronRight aria-hidden className="size-5" />
          </RoundButton>
        </div>
      </div>

      <VideoLightbox
        items={entries}
        index={open ? active : null}
        onIndexChange={(index) => {
          if (index === null) setOpen(false);
          else setActive(index);
        }}
        lang={lang}
        labels={labels}
      />
    </div>
  );
}
