"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

import { DURATION, EASE_EDITORIAL, VIEWPORT } from "./config";

type FadeInTag = "div" | "p" | "li" | "span" | "figure" | "article";

interface FadeInProps {
  children: ReactNode;
  as?: FadeInTag;
  className?: string;
  delay?: number;
}

/** Quiet entrance for body copy and small UI: opacity plus a 12px rise. */
export function FadeIn({ children, as = "div", className, delay = 0 }: FadeInProps) {
  const Component = motion[as];

  return (
    <Component
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.fade, ease: EASE_EDITORIAL, delay }}
    >
      {children}
    </Component>
  );
}
