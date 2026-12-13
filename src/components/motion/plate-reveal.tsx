"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { cn } from "@/lib/utils";

import { DURATION, EASE_EDITORIAL, VIEWPORT } from "./config";

interface PlateRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const OPEN = "inset(0% 0% 0% 0%)";
const CLOSED = "inset(100% 0% 0% 0%)";

const scale: Variants = {
  hidden: { scale: 1.12 },
  shown: { scale: 1 },
};

/**
 * Unmasks a frame from bottom to top while its content settles from 1.12 to 1.
 * The signature reveal for every image and plate.
 */
export function PlateReveal({ children, className, delay = 0 }: PlateRevealProps) {
  // Motion's reduced-motion mode only stills transforms, so the clip is skipped by hand.
  const reducedMotion = useReducedMotion();
  const transition = { duration: DURATION.plate, ease: EASE_EDITORIAL, delay };
  const clip: Variants = {
    hidden: { clipPath: reducedMotion ? OPEN : CLOSED },
    shown: { clipPath: OPEN },
  };

  return (
    <motion.div
      className={cn("relative", className)}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
    >
      <motion.div
        data-reveal
        variants={clip}
        transition={transition}
        className="size-full overflow-hidden"
      >
        <motion.div
          data-reveal
          variants={scale}
          transition={transition}
          className="size-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
