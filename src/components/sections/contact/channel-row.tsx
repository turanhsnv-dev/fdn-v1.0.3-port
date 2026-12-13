import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { FadeIn, RuleDraw } from "@/components/motion";
import { Slate } from "@/components/primitives";
import { pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ChannelRowProps {
  /** Zero-based position; printed as "01", "02"… */
  index: number;
  label: string;
  /** Mono line: a short note, the e-mail address or the @handle. */
  detail: string;
  /** Addresses and handles are set as typed, never uppercased. */
  verbatim?: boolean;
  href: string;
  /** Opens in a new tab; the hint is read out to screen readers. */
  newTabHint?: string;
  /** A second control beside the link (e.g. the copy button). */
  children?: ReactNode;
}

/**
 * One contact channel: a hairline row that is a single large link.
 * The link's hit area is stretched over the whole row, so an extra control
 * can sit on top of it without nesting interactive elements.
 */
export function ChannelRow({
  index,
  label,
  detail,
  verbatim = false,
  href,
  newTabHint,
  children,
}: ChannelRowProps) {
  const delay = index * 0.08;

  return (
    <li className="group/row relative">
      <RuleDraw delay={delay} className="absolute inset-x-0 top-0" />
      <FadeIn
        delay={delay}
        className="flex min-h-16 items-center gap-3 py-3.5 md:gap-6 md:py-7"
      >
        <a
          href={href}
          {...(newTabHint ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex min-w-0 flex-1 flex-col gap-1 after:absolute after:-inset-x-3 after:inset-y-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-dot md:flex-row md:items-baseline md:gap-6"
        >
          <Slate className="hidden w-8 shrink-0 md:block">
            <span aria-hidden>{pad2(index + 1)}</span>
          </Slate>
          <span className="font-display text-h2">{label}</span>{" "}
          <span
            className={cn(
              "truncate font-mono text-soft transition-colors duration-350 ease-editorial fine:group-hover/row:text-fg md:ml-auto",
              verbatim ? "text-[0.8125rem]" : "text-label uppercase",
            )}
          >
            {detail}
          </span>
          {newTabHint ? <span className="sr-only"> ({newTabHint})</span> : null}
        </a>
        {children ? <div className="relative z-10 shrink-0">{children}</div> : null}
        <ArrowRight
          aria-hidden
          strokeWidth={1}
          className="size-7 shrink-0 transition-transform duration-350 ease-editorial fine:group-hover/row:translate-x-2 md:size-9"
        />
      </FadeIn>
    </li>
  );
}
