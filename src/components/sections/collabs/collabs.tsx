import { FadeIn } from "@/components/motion";
import { SectionTitle, Slate } from "@/components/primitives";
import { VideoRail, getVideoLabels } from "@/components/video";
import { collabs } from "@/content/collabs";
import { t, type Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";

import { toCollabEntry } from "./entries";

interface CollabsProps {
  lang: Locale;
}

/**
 * Creative collaborations on a vellum band. Desktop: a sticky
 * column (title, lede, artist list) beside three staggered 9:16 cards.
 * Phones: title, a 9:16 rail, then the artist list. Cards and lightbox are
 * the same components as the darkroom.
 */
export function Collabs({ lang }: CollabsProps) {
  return (
    <section
      id="collabs"
      data-surface="vellum"
      aria-labelledby="collabs-title"
      className="collabs-band section-y"
    >
      <div className="flex flex-col lg:shell lg:grid lg:grid-cols-12 lg:gap-x-6">
        {/* One sticky column on desktop; on phones its two halves sit around the rail. */}
        <div className="contents lg:sticky lg:top-28 lg:col-span-4 lg:block lg:self-start">
          {/* A container, so the long title scales with its narrow desktop column. */}
          <header className="shell order-1 lg:px-0 lg:[container-type:inline-size]">
            <SectionTitle
              id="collabs-title"
              text={t(collabs.title, lang)}
              className="lg:text-[length:min(6rem,13cqi)]"
            />
            <FadeIn
              as="p"
              className="mt-6 max-w-[26ch] font-display text-lede italic text-balance"
            >
              {t(collabs.lede, lang)}
            </FadeIn>
          </header>

          <FadeIn className="shell order-3 mt-14 lg:mt-12 lg:px-0">
            <Slate as="p">{t(collabs.artistsLabel, lang)}</Slate>
            <ul className="collabs-artists mt-4 border-t">
              {collabs.items.map((collab, index) => (
                <li
                  key={collab.id}
                  className="grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-2 border-b py-4"
                >
                  <Slate>{pad2(index + 1)}</Slate>
                  <p>
                    <span className="block font-display text-2xl leading-tight">
                      {collab.artist}
                    </span>
                    <span className="mt-1 block text-sm text-soft">{t(collab.role, lang)}</span>
                  </p>
                  <Handle handle={collab.handle} url={collab.url} />
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <div className="collabs-cards order-2 mt-10 lg:order-0 lg:col-span-8 lg:mt-3">
          <VideoRail
            layout="stagger"
            italicTitles
            items={collabs.items.map((collab, index) => toCollabEntry(collab, index, lang))}
            lang={lang}
            labels={getVideoLabels(lang)}
            label={t(collabs.railLabel, lang)}
          />
        </div>
      </div>
    </section>
  );
}

interface HandleProps {
  handle: string;
  url?: string;
}

/** "@handle" — a link once the content file has the profile's URL. */
function Handle({ handle, url }: HandleProps) {
  const className = "font-mono text-label text-soft";

  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      lang="en"
      className={`${className} -my-3 py-3 underline-offset-4 fine:hover:text-fg fine:hover:underline`}
    >
      @{handle}
    </a>
  ) : (
    <span lang="en" className={className}>
      @{handle}
    </span>
  );
}
