import { Fragment } from "react";

import { FadeIn, PlateReveal, RuleDraw } from "@/components/motion";
import {
  Emphasis,
  MediaFrame,
  PillLink,
  SectionTitle,
  Slate,
} from "@/components/primitives";
import { profile } from "@/content/profile";
import { ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

import { CallSheet } from "./call-sheet";
import { buildSheet } from "./sheet";

interface ProfileProps {
  lang: Locale;
}

const TITLE_ID = "about-title";

/** §4 — about + digital comp card: sticky portrait left, bio and call sheet right. */
export function Profile({ lang }: ProfileProps) {
  const { labels, stats, details } = profile;

  return (
    <section id="about" aria-labelledby={TITLE_ID} className="section-y">
      <div className="shell grid-editorial gap-y-10 md:grid-rows-[auto_1fr] md:gap-y-14">
        <SectionTitle
          id={TITLE_ID}
          text={t(profile.title, lang)}
          className="col-span-full md:col-span-6 md:col-start-7"
        />

        <Portrait
          lang={lang}
          className="col-span-full md:sticky md:top-24 md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1 md:self-start"
        />

        <div className="col-span-full md:col-span-6 md:col-start-7">
          <FadeIn as="p" className="font-display text-lede text-pretty">
            <Emphasis text={t(profile.bio, lang)} />
          </FadeIn>

          <div className="mt-12 md:mt-16">
            <CallSheet
              sheet={buildSheet(lang)}
              measuredOn={stats.measuredOn}
              placeholderNote={
                stats.isPlaceholder ? t(ui.placeholderNote, lang) : null
              }
              compCardPdf={profile.compCardPdf}
              labels={{
                sheet: t(labels.sheet, lang),
                measured: t(labels.measured, lang),
                unitToggle: t(labels.unitToggle, lang),
                units: {
                  metric: t(labels.units.cm, lang),
                  imperial: t(labels.units.inch, lang),
                },
                copy: t(labels.copy, lang),
                copied: t(ui.copied, lang),
                copyFailed: t(labels.copyFailed, lang),
                compCard: t(labels.compCard, lang),
              }}
            />
          </div>

          <h3 className="sr-only">{t(labels.details, lang)}</h3>
          <dl className="mt-14 grid gap-x-6 md:mt-20 md:grid-cols-2">
            {details.map((detail, index) => (
              <div
                key={detail.id}
                className={cn(
                  "relative py-4 md:py-5",
                  /* An odd last item takes the full row instead of leaving a hole. */
                  index === details.length - 1 &&
                    details.length % 2 === 1 &&
                    "md:col-span-2",
                )}
              >
                <Slate as="dt">
                  <RuleDraw className="absolute inset-x-0 top-0" />
                  {t(detail.label, lang)}
                </Slate>
                <dd className="mt-1.5 max-w-[46ch] text-pretty">
                  {t(detail.value, lang)}
                </dd>
              </div>
            ))}
          </dl>

          <FadeIn className="mt-10 md:mt-12">
            <PillLink href="#contact" arrow className="w-full md:w-auto">
              {t(ui.bookLong, lang)}
            </PillLink>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

interface PortraitProps {
  lang: Locale;
  className?: string;
}

/** The plate sits inset on phones (3 of 4 columns) with its slate beside it. */
function Portrait({ lang, className }: PortraitProps) {
  const { media, slate } = profile.portrait;

  return (
    <figure className={cn("grid grid-cols-4 gap-x-3 md:block", className)}>
      {/* Capped by viewport height so the whole card stays visible while sticky. */}
      <div className="relative col-span-3 md:max-w-[calc((100svh-11rem)*0.8)]">
        {/* A second card behind, turned a few degrees, like a print on a pile. */}
        <span
          aria-hidden
          className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-[2.5deg] rounded-[3px] border border-rule-strong bg-vellum md:translate-x-4 md:translate-y-5"
        />
        {/* The card: a warm mat around the photo, with a hairline keyline inside it. */}
        <div className="relative rounded-[3px] bg-[#fbf8f2] p-2.5 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset,0_22px_40px_-18px_rgb(28_22_19/0.35),0_2px_6px_rgb(28_22_19/0.08)] md:p-4">
          <PlateReveal>
            <MediaFrame
              media={media}
              lang={lang}
              aspect="4:5"
              drift
              sizes="(min-width: 768px) 40vw, 75vw"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-darkroom/70 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-paper md:p-5">
                <span className="font-display text-2xl italic leading-none md:text-4xl">Fidan</span>
                <Slate className="text-paper/80">{t(slate[2], lang)}</Slate>
              </span>
            </MediaFrame>
          </PlateReveal>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 border border-rule md:inset-2"
          />
        </div>
        {/* Seal: a slowly turning ring of text on the corner. */}
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          className="portrait-seal absolute -top-5 -right-3 size-20 md:-top-7 md:-right-6 md:size-28"
        >
          <circle cx="50" cy="50" r="49" className="fill-fg" />
          <circle cx="50" cy="50" r="46" fill="none" className="stroke-page/40" strokeWidth="0.4" />
          <defs>
            <path id="seal-ring" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
          </defs>
          <text className="fill-page font-mono text-[8.5px] tracking-[0.32em]">
            <textPath href="#seal-ring">FIDAN · BAKU · AZERBAIJAN ·   </textPath>
          </text>
          <circle cx="50" cy="50" r="3" className="fill-dot" />
        </svg>
      </div>
      <Slate
        as="figcaption"
        className="self-end pl-2 md:mt-7 md:block md:pl-0"
      >
        {slate.map((line, index) => (
          <Fragment key={index}>
            {index > 0 ? (
              <span aria-hidden className="hidden md:inline">
                {" · "}
              </span>
            ) : null}
            <span className="block md:inline">{t(line, lang)}</span>
          </Fragment>
        ))}
      </Slate>
    </figure>
  );
}
