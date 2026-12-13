import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type SlateTag = "span" | "p" | "div" | "figcaption" | "dt" | "time";

interface SlateProps extends Omit<ComponentProps<"span">, "children" | "ref"> {
  children: ReactNode;
  as?: SlateTag;
}

/**
 * Mono, uppercase print slate — frame numbers, captions, timecodes.
 * Used sparingly; it is not an eyebrow above every heading.
 */
export function Slate({
  children,
  as: Component = "span",
  className,
  ...props
}: SlateProps) {
  return (
    <Component
      className={cn(
        "font-mono text-label uppercase tabular-nums text-soft",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
