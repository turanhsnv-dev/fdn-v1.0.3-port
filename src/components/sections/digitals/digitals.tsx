import { Gallery, GalleryTrigger, type GalleryItem } from "@/components/gallery";
import { FadeIn } from "@/components/motion";
import { MediaFrame, SectionTitle, Slate } from "@/components/primitives";
import { digitals } from "@/content/digitals";
import { ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Registration mark that stands in for the subject on a placeholder frame. */
function Crosshair() {
  return <span aria-hidden className="digitals-crosshair" />;
}

interface DigitalsProps {
  lang: Locale;
}

/** Unretouched digitals, presented as a raw contact sheet on bone. */
export function Digitals({ lang }: DigitalsProps) {
  const { frames } = digitals;

  const items: GalleryItem[] = frames.map((frame) => ({
    id: frame.id,
    media: frame.media,
    aspect: "3:4",
    caption: `${frame.id} — ${t(frame.label, lang)}`,
    overlay: frame.media.kind === "placeholder" ? <Crosshair /> : undefined,
  }));

  return (
    <section
      id="digitals"
      data-surface="bone"
      aria-labelledby="digitals-title"
      className="section-y"
    >
      <div className="shell">
        <header className="grid-editorial items-end gap-y-6">
          <SectionTitle
            id="digitals-title"
            text={t(digitals.title, lang)}
            className="col-span-full md:col-span-7"
          />
          <FadeIn
            as="p"
            className="col-span-full max-w-[40ch] text-soft md:col-span-4 md:col-start-9 md:pb-3"
          >
            {t(digitals.intro, lang)}
          </FadeIn>
        </header>

        {/* The sheet's header line, as on the edge of a contact print. */}
        <FadeIn className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-fg pt-3 md:mt-12">
          <Slate as="p">
            {digitals.traits.map((trait) => t(trait, lang)).join(" · ")} ·{" "}
            <span className="whitespace-nowrap">
              {t(digitals.updatedLabel, lang)}:{" "}
              <time dateTime={digitals.updated}>{digitals.updated}</time>
            </span>
          </Slate>
          <Slate as="p" className="max-md:hidden">
            {frames[0]?.id}—{frames.at(-1)?.id} · {pad2(frames.length)}
          </Slate>
        </FadeIn>

        <Gallery
          items={items}
          lang={lang}
          labels={{
            title: t(digitals.galleryTitle, lang),
            close: t(ui.close, lang),
            previous: t(ui.previous, lang),
            next: t(ui.next, lang),
          }}
        >
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:grid-cols-5 md:gap-x-6">
            {frames.map((frame, index) => (
              <FadeIn
                key={frame.id}
                as="figure"
                delay={index * 0.05}
                // The headshot leads the sheet on phones.
                className={cn(index === 0 && "max-md:col-span-2")}
              >
                <GalleryTrigger
                  index={index}
                  label={`${t(digitals.openFrame, lang)}: ${frame.id} — ${t(frame.label, lang)}`}
                  className="block w-full border border-fg p-1.5"
                >
                  <MediaFrame
                    media={frame.media}
                    lang={lang}
                    aspect="3:4"
                    sizes={
                      index === 0
                        ? "(min-width: 768px) 18vw, 100vw"
                        : "(min-width: 768px) 18vw, 50vw"
                    }
                  >
                    {frame.media.kind === "placeholder" ? <Crosshair /> : null}
                  </MediaFrame>
                </GalleryTrigger>
                <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3">
                  <Slate className="text-fg">{frame.id}</Slate>
                  <Slate>{t(frame.label, lang)}</Slate>
                </figcaption>
              </FadeIn>
            ))}
          </div>
        </Gallery>
      </div>
    </section>
  );
}
