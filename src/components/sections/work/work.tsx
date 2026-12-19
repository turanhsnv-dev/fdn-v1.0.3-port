import { FadeIn, RuleDraw } from "@/components/motion";
import { PillLink, SectionTitle, Slate } from "@/components/primitives";
import { getVideoLabels } from "@/components/video";
import { ui } from "@/content/site";
import { work } from "@/content/work";
import { t, type Locale } from "@/i18n/config";

import { reelEntry, toWorkEntry, workCount, workFilters } from "./entries";
import { ReelStage } from "./reel-stage";
import { WorksBrowser } from "./works-browser";

interface WorkProps {
  lang: Locale;
}

/**
 * The darkroom: the showreel and the strip of commercial films. It stands on
 * the dark stage the page opens with (see `page.tsx`); everything inside uses
 * surface-aware colours.
 */
export function Work({ lang }: WorkProps) {
  const labels = getVideoLabels(lang);

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <header className="shell grid-editorial items-end gap-y-6">
        <SectionTitle
          id="work-title"
          text={t(work.title, lang)}
          className="col-span-4 md:col-span-7"
        />
        <FadeIn className="col-span-4 md:col-start-9 md:pb-2 lg:pb-4">
          <p className="font-display text-lede italic text-balance">{t(work.lede, lang)}</p>
          <Slate as="p" className="mt-4">
            {workCount(lang)}
          </Slate>
        </FadeIn>
      </header>

      <ReelStage
        lang={lang}
        entries={[reelEntry(lang), ...work.works.map((item, index) => toWorkEntry(item, index, lang))]}
        labels={labels}
        action={t(work.reelAction, lang)}
        hint={t(work.reelHint, lang)}
      />

      <WorksBrowser
        lang={lang}
        items={work.works.map((item, index) => toWorkEntry(item, index, lang))}
        filters={workFilters(lang)}
        labels={labels}
        filterLabel={t(work.filterLabel, lang)}
        railLabel={t(work.railLabel, lang)}
      />

      <div className="shell mt-16 md:mt-24">
        <RuleDraw />
        <FadeIn className="flex flex-col items-start gap-6 pt-8 md:flex-row md:items-center md:justify-between md:pt-10">
          <p className="font-display text-h2 text-balance">{t(work.outro, lang)}</p>
          <PillLink href="#contact" arrow>
            {t(ui.bookLong, lang)}
          </PillLink>
        </FadeIn>
      </div>
    </section>
  );
}
