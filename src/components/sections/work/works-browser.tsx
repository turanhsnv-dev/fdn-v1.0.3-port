"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RadioGroup } from "radix-ui";

import { EASE_TURN } from "@/components/motion";
import { VideoRail, type VideoLabels } from "@/components/video";
import type { Locale } from "@/i18n/config";

import type { WorkEntry, WorkFilter } from "./entries";

interface WorksBrowserProps {
  items: WorkEntry[];
  filters: WorkFilter[];
  lang: Locale;
  labels: VideoLabels;
  filterLabel: string;
  railLabel: string;
}

/**
 * Filter chips over the film strip. Choosing a category cross-fades to a
 * fresh rail, which also resets its scroll; nothing changes size.
 */
export function WorksBrowser({
  items,
  filters,
  lang,
  labels,
  filterLabel,
  railLabel,
}: WorksBrowserProps) {
  const [filter, setFilter] = useState("all");
  const [filtered, setFiltered] = useState(false);

  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <div className="film-strip mt-14 md:mt-20">
      <div className="shell">
        <RadioGroup.Root
          value={filter}
          onValueChange={(value) => {
            setFilter(value);
            setFiltered(true);
          }}
          orientation="horizontal"
          aria-label={filterLabel}
          className="flex flex-wrap gap-2 md:gap-3"
        >
          {filters.map((option) => (
            <RadioGroup.Item
              key={option.value}
              value={option.value}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-rule-strong px-5 text-[0.9375rem] font-medium transition-[background-color,color,border-color] duration-350 ease-editorial data-[state=checked]:border-fg data-[state=checked]:bg-fg data-[state=checked]:text-page fine:data-[state=unchecked]:hover:border-fg"
            >
              {option.label}
              <span className="font-mono text-[0.6875rem] tabular-nums opacity-70">
                {option.count}
              </span>
            </RadioGroup.Item>
          ))}
        </RadioGroup.Root>
      </div>

      <div className="film-strip-stage mt-8 md:mt-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: EASE_TURN }}
          >
            <VideoRail
              items={visible}
              lang={lang}
              labels={labels}
              label={railLabel}
              // Plates develop once, on arrival — not on every filter change.
              reveal={!filtered}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
