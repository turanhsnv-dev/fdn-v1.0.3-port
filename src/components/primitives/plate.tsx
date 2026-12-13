import type { ReactNode } from "react";

import type { PlaceholderMedia } from "@/content/types";
import { cn } from "@/lib/utils";

interface PlateProps {
  tone: PlaceholderMedia["tone"];
  glyph?: string;
  crop?: PlaceholderMedia["crop"];
  /** Slowly drifts the light pools. Use on one or two hero plates only. */
  drift?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * Art-directed placeholder: toned paper, pools of light, a cropped italic
 * letterform and grain. Stands in for a photo until the real one exists.
 * Styles live in globals.css (`.plate`).
 */
export function Plate({
  tone,
  glyph = "F",
  crop = 0,
  drift = false,
  className,
  children,
}: PlateProps) {
  return (
    <div
      className={cn("plate", className)}
      data-tone={tone}
      data-crop={crop}
      data-drift={drift ? "" : undefined}
    >
      <span aria-hidden className="plate__light" />
      <span aria-hidden lang="az" className="plate__glyph">
        {glyph}
      </span>
      {children}
    </div>
  );
}
