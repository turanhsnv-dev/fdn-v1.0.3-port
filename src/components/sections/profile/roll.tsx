import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface RollProps {
  first: ReactNode;
  second: ReactNode;
  /** Which of the two is currently showing. */
  showing: "first" | "second";
  /** False until the first interaction, so nothing animates on load. */
  rolled: boolean;
  className?: string;
}

/**
 * Two values stacked in one cell: the old one rolls up and out, the new one
 * rises in. The cell is as wide as the wider value, so nothing shifts.
 * Wrap it in a `text-mask`; the animation lives in profile.css (`.profile-roll`).
 */
export function Roll({ first, second, showing, rolled, className }: RollProps) {
  return (
    <span
      className={cn("profile-roll", className)}
      data-rolled={rolled ? "" : undefined}
    >
      <span
        data-state={showing === "first" ? "active" : "inactive"}
        aria-hidden={showing !== "first"}
      >
        {first}
      </span>
      <span
        data-state={showing === "second" ? "active" : "inactive"}
        aria-hidden={showing !== "second"}
      >
        {second}
      </span>
    </span>
  );
}
