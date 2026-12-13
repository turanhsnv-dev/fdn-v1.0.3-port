import { MediaFrame, pillClass } from "@/components/primitives";
import type { Locale } from "@/i18n/config";

import { MetaLine } from "./meta-line";
import type { VideoEntry, VideoLabels } from "./types";

interface VideoPlayerProps {
  item: VideoEntry;
  lang: Locale;
  labels: Pick<VideoLabels, "comingSoon" | "watchOnInstagram">;
}

const EMBED_ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";

function embedUrl(source: { type: "youtube" | "vimeo"; id: string }): string {
  const id = encodeURIComponent(source.id);
  return source.type === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`
    : `https://player.vimeo.com/video/${id}?autoplay=1&playsinline=1&dnt=1`;
}

/**
 * The film itself, whatever it plays from. It is only ever mounted inside the
 * open lightbox, so embeds load on demand and a tap is the user gesture that
 * allows sound.
 */
export function VideoPlayer({ item, lang, labels }: VideoPlayerProps) {
  const { source, poster } = item;

  if (source.type === "file") {
    return (
      <video
        src={source.src}
        poster={poster.kind === "image" ? poster.src : undefined}
        controls
        playsInline
        autoPlay
        className="size-full bg-darkroom object-contain"
      />
    );
  }

  if (source.type === "youtube" || source.type === "vimeo") {
    return (
      <iframe
        src={embedUrl(source)}
        title={item.title}
        allow={EMBED_ALLOW}
        allowFullScreen
        className="size-full border-0 bg-darkroom"
      />
    );
  }

  return (
    <MediaFrame
      media={poster}
      lang={lang}
      aspect="free"
      sizes="(min-width: 1024px) 80vw, 92vw"
      drift={source.type === "none"}
      className="size-full"
    >
      {source.type === "instagram" ? (
        <span className="absolute inset-0 grid place-items-center">
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={pillClass({ size: "md" })}
          >
            {labels.watchOnInstagram}
            <span aria-hidden>↗</span>
          </a>
        </span>
      ) : (
        <>
          <span className="absolute inset-0 grid place-items-center">
            <span className="inline-flex items-center gap-2.5 bg-page px-3.5 py-2 font-mono text-label text-fg uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-dot" />
              {labels.comingSoon}
            </span>
          </span>
          <MetaLine
            as="span"
            parts={item.slate}
            separator=" — "
            className="absolute bottom-0 left-0 bg-page px-3 py-2 text-fg"
          />
        </>
      )}
    </MediaFrame>
  );
}
