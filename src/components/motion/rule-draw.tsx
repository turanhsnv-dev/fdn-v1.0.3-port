"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import { DURATION, EASE_EDITORIAL, VIEWPORT } from "./config";

interface RuleDrawProps {
  className?: string;
  delay?: number;
}

/** A hairline that draws itself from left to right. */
export function RuleDraw({ className, delay = 0 }: RuleDrawProps) {
  return (
    <motion.span
      aria-hidden
      data-reveal
      className={cn("block h-px w-full origin-left bg-rule", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.text, ease: EASE_EDITORIAL, delay }}
    />
  );
}
