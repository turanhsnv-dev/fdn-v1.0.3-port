import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const DOTTED = "İ";

interface WordmarkProps {
  className?: string;
}

/**
 * The small nameplate. The İ is set twice: the copy on top is the accent
 * colour and clipped to the dot (see `.wordmark-dot`), so "the dot" is the
 * typeface's own.
 */
export function Wordmark({ className }: WordmarkProps) {
  const split = site.wordmark.indexOf(DOTTED);
  const head = split === -1 ? site.wordmark : site.wordmark.slice(0, split);
  const tail = split === -1 ? "" : site.wordmark.slice(split + DOTTED.length);

  return (
    <span
      lang="az"
      className={cn(
        "font-display text-[1.375rem] leading-none tracking-[0.05em] whitespace-nowrap md:text-[1.75rem]",
        className,
      )}
    >
      {head}
      {split === -1 ? null : (
        <span className="relative inline-block">
          {DOTTED}
          <span
            aria-hidden
            className="wordmark-dot absolute inset-0 text-dot select-none"
          >
            {DOTTED}
          </span>
        </span>
      )}
      {tail}
    </span>
  );
}
