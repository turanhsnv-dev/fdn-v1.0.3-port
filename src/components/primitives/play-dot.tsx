import { cn } from "@/lib/utils";

type PlayDotSize = "sm" | "md" | "lg";

interface PlayDotProps {
  size?: PlayDotSize;
  /** `accent` = the oxblood/rouge dot; `ivory` = light dot for use on media. */
  tone?: "accent" | "ivory";
  className?: string;
}

const sizes: Record<PlayDotSize, string> = {
  sm: "size-10",
  md: "size-12",
  lg: "size-18 md:size-22",
};

/**
 * "The dot" as a play button. Purely visual — put it inside the <button> or
 * <a> that actually plays, which also carries the accessible label.
 */
export function PlayDot({ size = "md", tone = "accent", className }: PlayDotProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full transition-transform duration-350 ease-editorial",
        tone === "accent" ? "bg-dot text-paper" : "bg-paper text-ink",
        sizes[size],
        className,
      )}
    >
      <svg viewBox="0 0 12 14" className="ml-[8%] h-[28%] w-auto fill-current">
        <path d="M0 0 12 7 0 14Z" />
      </svg>
    </span>
  );
}
