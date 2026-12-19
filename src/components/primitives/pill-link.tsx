import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type PillVariant = "solid" | "outline";
type PillSize = "md" | "lg";

interface PillOwnProps {
  variant?: PillVariant;
  size?: PillSize;
  /** Trailing arrow that slides on hover. */
  arrow?: boolean;
  children: ReactNode;
}

const base =
  "group/pill inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-sans font-medium whitespace-nowrap transition-opacity duration-350 ease-editorial select-none";

const variants: Record<PillVariant, string> = {
  /* Inverts against whatever surface it sits on: ink on paper, ivory on oxblood. */
  solid: "bg-fg text-page fine:hover:opacity-85",
  outline:
    "border border-rule-strong text-fg fine:hover:bg-fg fine:hover:text-page fine:hover:border-fg fine:transition-[background-color,color,border-color] fine:duration-350",
};

const sizes: Record<PillSize, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-13 px-7 text-base",
};

export function pillClass({
  variant = "solid",
  size = "lg",
  className,
}: { variant?: PillVariant; size?: PillSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

function Arrow() {
  return (
    <span
      aria-hidden
      className="transition-transform duration-350 ease-editorial fine:group-hover/pill:translate-x-1"
    >
      →
    </span>
  );
}

/** The site's one call-to-action shape: a full pill that echoes the dot. */
export function PillLink({
  variant,
  size,
  arrow = false,
  className,
  children,
  ...props
}: PillOwnProps & ComponentProps<"a">) {
  return (
    <a className={pillClass({ variant, size, className })} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </a>
  );
}

export function PillButton({
  variant,
  size,
  arrow = false,
  className,
  children,
  type = "button",
  ...props
}: PillOwnProps & ComponentProps<"button">) {
  return (
    <button type={type} className={pillClass({ variant, size, className })} {...props}>
      {children}
      {arrow ? <Arrow /> : null}
    </button>
  );
}
