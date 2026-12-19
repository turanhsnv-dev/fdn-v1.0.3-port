"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Wordmark } from "./wordmark";

/** Past this scroll offset the bar gets its solid page background. */
const SOLID_AFTER = 80;
/** Scroll distance (px) that counts as a deliberate change of direction. */
const DIRECTION_TOLERANCE = 6;
/** The cover section. It is dark, so the bar is set in the dark palette while over it. */
const COVER = "#top";

interface MastheadFrameProps {
  /** Accessible name of the small wordmark link. */
  homeLabel: string;
  /** Navigation and actions, rendered on the server. */
  children: ReactNode;
}

/**
 * The fixed bar itself: transparent at the very top, solid after a short
 * scroll, out of the way while reading down and back on the first scroll up.
 */
export function MastheadFrame({ homeLabel, children }: MastheadFrameProps) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The cover is a new element after a language switch, so watch it again then.
  const pathname = usePathname();
  // True on the server too: a page is normally opened at its top, on the cover.
  const [onCover, setOnCover] = useState(true);

  useEffect(() => {
    const cover = document.querySelector(COVER);

    // No cover on this page (e.g. the 404): the bar follows the page's own colours.
    if (!cover) {
      const frame = requestAnimationFrame(() => setOnCover(false));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => setOnCover(entries[entries.length - 1].isIntersecting),
      // Only a thin band at the top of the screen counts: is the cover under the bar?
      { rootMargin: "0px 0px -99% 0px" },
    );
    observer.observe(cover);

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;

      setSolid(y > SOLID_AFTER);

      if (y <= SOLID_AFTER) {
        setHidden(false);
      } else if (Math.abs(delta) > DIRECTION_TOLERANCE) {
        setHidden(delta > 0);
      } else {
        // Too small to call a direction: keep the anchor so slow scrolls add up.
        return;
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      // Dark palette over the cover, from the first paint; elsewhere the page decides.
      data-surface={onCover ? "darkroom" : undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-40 bg-transparent text-fg transition-transform duration-600 ease-editorial motion-reduce:transition-none",
        // Never slide away from under a keyboard user.
        "has-focus-visible:translate-y-0",
        hidden && "-translate-y-full",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b border-rule bg-page opacity-0 transition-opacity duration-350 ease-turn",
          solid && "opacity-100",
        )}
      />

      <div className="shell relative grid h-14 grid-cols-[1fr_auto] items-center md:h-18 md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" aria-label={homeLabel} className="-mx-2 inline-flex h-11 items-center justify-self-start px-2">
          <Wordmark />
        </a>

        {children}
      </div>
    </header>
  );
}
