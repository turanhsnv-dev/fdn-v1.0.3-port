"use client";

import { useState, type ReactNode } from "react";

import { Slate } from "@/components/primitives";
import { cn } from "@/lib/utils";

interface MarqueePlaybackProps {
  /** The band's small heading, set on the same line as the toggle. */
  heading: ReactNode;
  pauseLabel: string;
  resumeLabel: string;
  /** The moving track. Stops while this wrapper carries `data-paused`. */
  children: ReactNode;
  className?: string;
}

/**
 * Owns the one piece of state the band has: whether the loop is running.
 * The visible toggle is what makes moving content stoppable (WCAG 2.2.2).
 */
export function MarqueePlayback({
  heading,
  pauseLabel,
  resumeLabel,
  children,
  className,
}: MarqueePlaybackProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div data-paused={paused ? "" : undefined} className={className}>
      <div className="shell flex min-h-11 items-center justify-between gap-6">
        {heading}
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="group/toggle -mr-2 inline-flex min-h-11 shrink-0 items-center gap-2.5 px-2 motion-reduce:hidden"
        >
          <PlaybackGlyph paused={paused} />
          <Slate className="text-fg underline-offset-4 fine:group-hover/toggle:underline">
            {paused ? resumeLabel : pauseLabel}
          </Slate>
        </button>
      </div>
      {children}
    </div>
  );
}

/** Two bars while running, a triangle while stopped. */
function PlaybackGlyph({ paused }: { paused: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 8 8"
      className={cn("size-2 fill-current", paused && "text-dot")}
    >
      {paused ? <path d="M1 0 8 4 1 8Z" /> : <path d="M1 0h2v8H1zM5 0h2v8H5z" />}
    </svg>
  );
}
