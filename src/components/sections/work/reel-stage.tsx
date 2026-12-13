"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "motion/react";

import { PlateReveal } from "@/components/motion";
import { MediaFrame, PlayDot, Slate } from "@/components/primitives";
import { MetaLine, VideoLightbox, type VideoEntry, type VideoLabels } from "@/components/video";
import type { Locale } from "@/i18n/config";

interface ReelStageProps {
  entry: VideoEntry;
  lang: Locale;
  labels: VideoLabels;
  /** Accessible name of the plate: "Showreel-ə bax". */
  action: string;
  /** Bottom-right hint: "Səsli bax". */
  hint: string;
}

/**
 * The main reel plate. On phones it is a full-bleed 16:9 poster. On desktop
 * (see `.reel-track` in work.css) it pins for half a screen while its clip
 * opens from an inset card to full bleed — the one scrubbed element on the
 * site. Motion only feeds the 1 → 0 progress; CSS decides whether to use it.
 */
export function ReelStage({ entry, lang, labels, action, hint }: ReelStageProps) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 0.4", "end end"],
  });
  const inset = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <div id="reel" ref={track} className="reel-track">
      <motion.div className="reel-pin" style={{ "--reel-inset": inset } as MotionStyle}>
        <PlateReveal className="size-full">
          <MediaFrame
            media={entry.poster}
            lang={lang}
            aspect="free"
            sizes="100vw"
            drift
            className="size-full"
          >
            {/* Keeps the slates legible over any real poster frame. */}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-darkroom/55 to-transparent"
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-rouge" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`${action} · ${entry.duration}`}
              className="group/reel absolute inset-0 grid place-items-center -outline-offset-4"
            >
              <PlayDot size="lg" tone="ivory" className="fine:group-hover/reel:scale-110" />
              <MetaLine
                as="span"
                parts={entry.slate}
                className="reel-corner-start absolute bottom-4 left-5 text-paper md:bottom-8 md:left-10"
              />
              <Slate className="reel-corner-end absolute top-4 right-5 text-paper sm:top-auto sm:bottom-4 md:right-10 md:bottom-8">
                {hint}
              </Slate>
            </button>
          </MediaFrame>
        </PlateReveal>
      </motion.div>

      <VideoLightbox
        items={[entry]}
        index={open ? 0 : null}
        onIndexChange={(index) => setOpen(index !== null)}
        lang={lang}
        labels={labels}
      />
    </div>
  );
}
