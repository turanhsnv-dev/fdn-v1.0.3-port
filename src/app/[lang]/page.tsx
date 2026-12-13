import { notFound } from "next/navigation";

import { BookingBar, Masthead, SkipLink } from "@/components/chrome";
import { ActZone } from "@/components/primitives";
import { Colophon } from "@/components/sections/colophon";
import { Collabs } from "@/components/sections/collabs";
import { Contact } from "@/components/sections/contact";
import { Digitals } from "@/components/sections/digitals";
import { Hero } from "@/components/sections/hero";
import { Lookbook } from "@/components/sections/lookbook";
import { MarqueeBand } from "@/components/sections/marquee";
import { Profile } from "@/components/sections/profile";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";
import { marquee } from "@/content/marquee";
import { hasLocale } from "@/i18n/config";
import { personJsonLd, serializeJsonLd } from "@/lib/json-ld";

/** The whole site: one page, read top to bottom like a single magazine issue. */
export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(personJsonLd(lang)) }}
      />
      <SkipLink lang={lang} />
      <Masthead lang={lang} />
      <main id="main">
        {/*
          The dark stage: the page opens on the cover photo and stays in ink
          through the reel, then turns to paper at the profile. The wrapper is
          dark by itself (first paint, no script); the zone also switches the
          page and the masthead while it is mid-screen.
        */}
        <div data-surface="darkroom">
          <ActZone act="darkroom">
            <Hero lang={lang} />
            {/*
              The cover already lists her fields along its bottom edge, so the
              moving band only appears once `marquee.brands` has brand names.
            */}
            {marquee.brands.length > 0 ? <MarqueeBand lang={lang} /> : null}
            <Work lang={lang} />
          </ActZone>
        </div>
        <Profile lang={lang} />
        <Lookbook lang={lang} />
        <Collabs lang={lang} />
        <Digitals lang={lang} />
        <Services lang={lang} />
        <Contact lang={lang} />
      </main>
      <Colophon lang={lang} />
      <BookingBar lang={lang} />
    </>
  );
}
