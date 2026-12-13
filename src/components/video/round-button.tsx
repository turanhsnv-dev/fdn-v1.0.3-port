import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

interface RoundButtonProps extends Omit<ComponentProps<"button">, "aria-label"> {
  /** Accessible name — the button only shows an icon. */
  label: string;
}

/** 48px round hairline control (previous / next). */
export function RoundButton({
  label,
  className,
  children,
  type = "button",
  ...props
}: RoundButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full border border-rule-strong text-fg transition-[background-color,color,border-color,opacity] duration-350 ease-editorial disabled:opacity-35 fine:enabled:hover:border-fg fine:enabled:hover:bg-fg fine:enabled:hover:text-page",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
