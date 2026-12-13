import { MediaFrame } from "@/components/primitives";
import type { Still } from "@/content/types";
import type { Locale } from "@/i18n/config";

interface CoverPhotoProps {
  media: Still;
  lang: Locale;
}

/**
 * The cover photo and the dark veil over it. On large screens the photo spans
 * the cover, anchored right, and a light veil darkens its left edge so the
 * headline stays legible. Layout and gradients live in
 * `styles/hero.css`.
 */
export function CoverPhoto({ media, lang }: CoverPhotoProps) {
  return (
    <div className="cover__photo">
      <div data-reveal className="cover-photo__in">
        <MediaFrame
          media={media}
          lang={lang}
          aspect="free"
          sizes="(min-width: 64rem) 90vw, 100vw"
          preload
          // No light backing behind the image: the cover is dark while it loads.
          className="size-full [&>div]:bg-transparent"
        />
      </div>
      <span aria-hidden className="cover__veil" />
    </div>
  );
}
