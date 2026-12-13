import { MaskText } from "@/components/motion";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  /** Sentence-case title; wrap the italic part in *asterisks*. */
  text: string;
  as?: "h1" | "h2" | "h3";
  /** `display` is reserved for the contact finale. */
  size?: "h1" | "display";
  /** Set on the heading itself, for `aria-labelledby`. */
  id?: string;
  className?: string;
}

/** Serif section heading that rises word by word. */
export function SectionTitle({
  text,
  as = "h2",
  size = "h1",
  id,
  className,
}: SectionTitleProps) {
  return (
    <MaskText
      as={as}
      id={id}
      text={text}
      className={cn(
        "font-display font-normal text-balance",
        size === "display" ? "text-display" : "text-h1",
        className,
      )}
    />
  );
}
