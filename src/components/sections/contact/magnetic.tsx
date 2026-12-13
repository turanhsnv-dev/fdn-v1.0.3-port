"use client";

import type { PointerEvent, ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

import { DURATION, EASE_EDITORIAL } from "@/components/motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  /** Furthest the content may travel towards the pointer, in px. */
  pull?: number;
  className?: string;
}

const EASE = { duration: DURATION.ui, ease: EASE_EDITORIAL } as const;

/**
 * Lets its content lean a few pixels towards a nearby mouse pointer.
 * Touch and pen input, and visitors who prefer reduced motion, get nothing.
 */
export function Magnetic({ children, pull = 8, className }: MagneticProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reducedMotion = useReducedMotion();

  const attract = (event: PointerEvent<HTMLSpanElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;

    // Measured on the static outer field, so the moving content never feeds back.
    const field = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - field.left) / field.width - 0.5;
    const offsetY = (event.clientY - field.top) / field.height - 0.5;

    animate(x, offsetX * 2 * pull, EASE);
    animate(y, offsetY * 2 * pull, EASE);
  };

  const release = () => {
    animate(x, 0, EASE);
    animate(y, 0, EASE);
  };

  return (
    <span
      className={cn("-m-4 inline-block p-4", className)}
      onPointerMove={attract}
      onPointerLeave={release}
    >
      <motion.span className="block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
