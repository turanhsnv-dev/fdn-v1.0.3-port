"use client";

import { motion, type Variants } from "motion/react";

import { parseEmphasisWords } from "@/lib/emphasis";

import { DURATION, EASE_EDITORIAL, VIEWPORT } from "./config";

type MaskTextTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface MaskTextProps {
  /** Content string. Parts wrapped in *asterisks* are set in italic. */
  text: string;
  as?: MaskTextTag;
  id?: string;
  className?: string;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
}

const word: Variants = {
  hidden: { y: "115%" },
  shown: {
    y: "0%",
    transition: { duration: DURATION.text, ease: EASE_EDITORIAL },
  },
};

/**
 * Text that rises word by word from behind a mask when scrolled into view.
 * Words are plain inline-blocks, so it survives resizes and font swaps.
 */
export function MaskText({
  text,
  as = "span",
  id,
  className,
  delay = 0,
  stagger = 0.04,
}: MaskTextProps) {
  const Component = motion[as];
  const words = parseEmphasisWords(text);

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((segments, index) => (
        <span key={index}>
          <span className="text-mask">
            <motion.span data-reveal variants={word} className="inline-block">
              {segments.map((segment, part) =>
                segment.em ? <em key={part}>{segment.text}</em> : segment.text,
              )}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Component>
  );
}
