import type { CSSProperties } from "react";

import { PillLink, PlayDot, Slate } from "@/components/primitives";

interface CoverCopyProps {
  /** Id of the h1, referenced by the section's `aria-labelledby`. */
  id: string;
  /** Read out before the headline: "Fidan — A presence that stays." */
  name: string;
  eyebrow: string;
  /** Headline lines; a closing full stop on the last line gets the accent colour. */
  lines: readonly string[];
  subline: string;
  primary: { label: string; href: string };
  reel: { label: string; href: string; duration: string };
}

/** The cover's text: who she is, one line of positioning, and the two ways in. */
export function CoverCopy({ id, name, eyebrow, lines, subline, primary, reel }: CoverCopyProps) {
  return (
    <div className="cover__copy">
      <p className="cover-eyebrow text-mask">
        <span data-reveal className="cover-line [--d:200ms]">
          {eyebrow}
        </span>
      </p>

      <h1 id={id} className="cover-headline">
        <span className="sr-only">{name} — </span>
        {lines.map((line, index) => {
          const last = index === lines.length - 1;
          const accent = last && line.endsWith(".");

          return (
            // A flex row per line: the mask becomes a flex item, so the lines
            // stack at exactly the headline's line-height.
            <span key={line} className="flex">
              <span className="text-mask">
                <span
                  data-reveal
                  className="cover-line block"
                  style={{ "--d": `${320 + index * 120}ms` } as CSSProperties}
                >
                  {accent ? (
                    <>
                      {line.slice(0, -1)}
                      <span className="text-dot">.</span>
                    </>
                  ) : (
                    line
                  )}
                </span>
              </span>
            </span>
          );
        })}
      </h1>

      <p
        data-reveal
        className="cover__subline cover-fade max-w-[30ch] font-display text-lede text-pretty [--d:700ms]"
      >
        {subline}
      </p>

      <div
        data-reveal
        className="cover-fade mt-5 flex flex-col gap-1 [--d:850ms] sm:flex-row sm:items-center sm:gap-6 lg:mt-8"
      >
        <PillLink
          href={primary.href}
          arrow
          className="w-full justify-between sm:w-auto sm:justify-center"
        >
          {primary.label}
        </PillLink>

        <a
          href={reel.href}
          className="group/reel inline-flex min-h-12 items-center gap-3 self-start font-medium whitespace-nowrap"
        >
          <PlayDot size="sm" className="fine:group-hover/reel:scale-108" />
          <span className="relative text-[0.9375rem]">
            {reel.label}
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-rule-strong transition-transform duration-350 ease-editorial fine:group-hover/reel:scale-x-0"
            />
          </span>
          <Slate>{reel.duration}</Slate>
        </a>
      </div>
    </div>
  );
}
