import { Fragment } from "react";

import { FadeIn, PlateReveal, RuleDraw } from "@/components/motion";
import {
  CropMarks,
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
      {/* Capped by viewport height so the whole plate stays visible while sticky. */}
      <div className="relative col-span-3 md:max-w-[calc((100svh-11rem)*0.8)]">
        <PlateReveal>
          <MediaFrame
            media={media}
            lang={lang}
            aspect="4:5"
            drift
            sizes="(min-width: 768px) 40vw, 75vw"
          />
        </PlateReveal>
        <CropMarks />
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
