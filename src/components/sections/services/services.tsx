import { FadeIn, RuleDraw } from "@/components/motion";
import { PillLink, SectionTitle, Slate } from "@/components/primitives";
import { services } from "@/content/services";
import type { Locale } from "@/i18n/config";

import { BookingProcess } from "./booking-process";
import { ServiceAccordion } from "./service-accordion";
import { ServiceIndex } from "./service-index";

interface ServicesProps {
  lang: Locale;
}

/**
 * Section 8 — what Fidan can be booked for and how a booking runs.
 * Purely typographic: an index of services, a four-step timeline, the rates note.
 */
export function Services({ lang }: ServicesProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="shell">
        {/* Above the list's stacking context, so the hover plate slides under the type. */}
        <header className="grid-editorial relative z-10 items-end gap-y-6">
          <SectionTitle
            id="services-title"
            text={services.title[lang]}
            className="col-span-4 md:col-span-8"
          />
          <FadeIn
            as="p"
            className="col-span-4 max-w-[30ch] font-display text-lede italic md:col-start-9 md:pb-2"
          >
            {services.lede[lang]}
          </FadeIn>
        </header>

        <ServiceIndex
          items={services.items}
          lang={lang}
          className="mt-14 hidden md:block lg:mt-20"
        />
        <ServiceAccordion items={services.items} lang={lang} className="mt-10 md:hidden" />

        <BookingProcess
          process={services.process}
          lang={lang}
          className="mt-[clamp(5rem,11vw,10rem)]"
        />

        <div className="mt-14 md:mt-24">
          <RuleDraw />
          <div className="grid-editorial items-center gap-y-8 pt-8">
            <Slate as="p" className="col-span-4 max-w-[52ch] leading-[1.7] md:col-span-6">
              {services.ratesNote[lang]}
            </Slate>
            <FadeIn className="col-span-4 md:col-start-9">
              <PillLink href="#contact" arrow className="w-full md:w-auto">
                {services.cta[lang]}
              </PillLink>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
