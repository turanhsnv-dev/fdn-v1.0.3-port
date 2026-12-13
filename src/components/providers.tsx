"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import "lenis/dist/lenis.css";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(FINE_POINTER);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True on mouse/trackpad devices; phones keep fully native scrolling. */
function useFinePointer() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
}

/**
 * App-wide client providers:
 * – Motion honours the visitor's reduced-motion setting everywhere.
 * – Lenis adds smooth scrolling on desktop only (it also respects reduced motion)
 *   and pauses itself while a dialog locks the page (`autoToggle`).
 */
export function Providers({ children }: { children: ReactNode }) {
  const finePointer = useFinePointer();

  return (
    <MotionConfig reducedMotion="user">
      {finePointer ? (
        <ReactLenis root options={{ lerp: 0.1, anchors: true, autoRaf: true, autoToggle: true }} />
      ) : null}
      {children}
    </MotionConfig>
  );
}
