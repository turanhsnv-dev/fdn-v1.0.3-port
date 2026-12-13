"use client";

import { useState } from "react";
import { motion, type Variants } from "motion/react";

import {
  DURATION,
  EASE_EDITORIAL,
  RuleDraw,
  VIEWPORT,
} from "@/components/motion";
import { PillLink, Slate } from "@/components/primitives";
import { cn } from "@/lib/utils";

import { CopyButton } from "./copy-button";
import { Roll } from "./roll";
import type { Reading, Sheet, UnitSystem } from "./sheet";
import { UnitToggle } from "./unit-toggle";

export interface CallSheetLabels {
  sheet: string;
  measured: string;
  unitToggle: string;
  units: Record<UnitSystem, string>;
  copy: string;
  copied: string;
  copyFailed: string;
  compCard: string;
}

interface CallSheetProps {
  sheet: Sheet;
  labels: CallSheetLabels;
  /** ISO year-month, e.g. "2026-12". */
  measuredOn: string;
  /** Shown while the stats are sample values; null once they are real. */
  placeholderNote: string | null;
  compCardPdf: string | null;
}

/** Seconds between one row's entrance and the next. */
const ROW_STAGGER = 0.04;

const rise: Variants = {
  hidden: { y: "115%" },
  shown: { y: "0%" },
};

function ReadingText({ reading }: { reading: Reading }) {
  return (
    <span className="whitespace-nowrap">
      {reading.value}
      {reading.unit ? (
        <span className="ml-[0.35em] font-mono text-[0.8125rem] tracking-normal text-soft md:text-[0.9375rem]">
          {reading.unit}
        </span>
      ) : null}
    </span>
  );
}

/**
 * The digital comp card: measurements as a print call sheet. Hairline rows on
 * desktop, a two-column grid of cells on phones.
 */
export function CallSheet({
  sheet,
  labels,
  measuredOn,
  placeholderNote,
  compCardPdf,
}: CallSheetProps) {
  /* null until the visitor touches the toggle — values only roll after that. */
  const [chosen, setChosen] = useState<UnitSystem | null>(null);
  const system = chosen ?? "metric";

  return (
    <div>
      <RuleDraw className="bg-rule-strong" />
      <div className="flex items-center justify-between gap-4 py-4">
        <div className="space-y-1.5">
          <div className="flex flex-col gap-x-2 gap-y-1.5 lg:flex-row">
            {/* `flex` drops the heading's own (larger) line box around the slate. */}
            <h3 className="flex">
              <Slate className="text-fg">{labels.sheet}</Slate>
            </h3>
            <span aria-hidden className="hidden lg:flex">
              <Slate>·</Slate>
            </span>
            <Slate as="p" className="whitespace-nowrap">
              {labels.measured}: <time dateTime={measuredOn}>{measuredOn}</time>
            </Slate>
          </div>
          {placeholderNote ? (
            <Slate
              as="p"
              className="flex items-center gap-2"
            >
              <span aria-hidden className="size-1.5 rounded-full bg-dot" />
              {placeholderNote}
            </Slate>
          ) : null}
        </div>
        <UnitToggle
          value={system}
          onChange={setChosen}
          label={labels.unitToggle}
          options={labels.units}
        />
      </div>

      <dl className="grid grid-cols-2 gap-x-3 md:block">
        {sheet.rows.map((row, index) => {
          const delay = index * ROW_STAGGER;

          return (
            <motion.div
              key={row.id}
              initial="hidden"
              whileInView="shown"
              viewport={VIEWPORT}
              className={cn(
                "relative py-4 md:flex md:items-baseline md:justify-between md:gap-6 md:py-5",
                index === 0 && "col-span-2",
              )}
            >
              <Slate as="dt">
                <RuleDraw className="absolute inset-x-0 top-0" delay={delay} />
                {row.label}
              </Slate>
              <dd
                className={cn(
                  "mt-1.5 flex font-display tabular-nums lining-nums md:mt-0 md:justify-end md:text-h2",
                  /* Words (hair, eyes) are set smaller than numerals in the narrow phone cells. */
                  row.imperial
                    ? "text-h2"
                    : "text-[1.375rem] leading-[1.3] md:leading-[1.08]",
                )}
              >
                <span className="text-mask">
                  <motion.span
                    data-reveal
                    variants={rise}
                    transition={{
                      duration: DURATION.text,
                      ease: EASE_EDITORIAL,
                      delay,
                    }}
                    className="block"
                  >
                    {row.imperial ? (
                      <Roll
                        className="md:justify-items-end"
                        rolled={chosen !== null}
                        showing={system === "metric" ? "first" : "second"}
                        first={<ReadingText reading={row.metric} />}
                        second={<ReadingText reading={row.imperial} />}
                      />
                    ) : (
                      row.metric.value
                    )}
                  </motion.span>
                </span>
              </dd>
            </motion.div>
          );
        })}
      </dl>
      <RuleDraw delay={sheet.rows.length * ROW_STAGGER} />

      <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap">
        <CopyButton
          text={sheet.copyText[system]}
          label={labels.copy}
          copiedLabel={labels.copied}
          failedLabel={labels.copyFailed}
          className="w-full md:w-auto"
        />
        {compCardPdf ? (
          <PillLink
            href={compCardPdf}
            download
            variant="outline"
            size="md"
            className="w-full md:w-auto"
          >
            {labels.compCard}
            <span aria-hidden>↓</span>
          </PillLink>
        ) : null}
      </div>
    </div>
  );
}
