"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

interface CopyButtonProps {
  /** Text placed on the clipboard. */
  value: string;
  label: string;
  copiedLabel: string;
  /** Accessible name, e.g. "Kopyala: booking@…". */
  description: string;
  className?: string;
}

const FEEDBACK_MS = 2200;

const stateClass = "col-start-1 row-start-1";
const iconClass = "size-4 md:hidden";

/** Small outlined pill that copies a value and confirms it, visibly and to screen readers. */
export function CopyButton({
  value,
  label,
  copiedLabel,
  description,
  className,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard unavailable (insecure context / denied): the address stays selectable.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), FEEDBACK_MS);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={description}
        className={cn("group/copy inline-flex h-11 items-center", className)}
      >
        {/* A round icon on phones (the address needs the room), a labelled pill from 768px. */}
        <span className="grid size-9 place-items-center rounded-full border border-rule-strong font-mono text-label uppercase text-fg transition-[background-color,color,border-color] duration-350 ease-editorial fine:group-hover/copy:border-fg fine:group-hover/copy:bg-fg fine:group-hover/copy:text-page md:h-8 md:w-auto md:px-3.5">
          {/* Both states share one cell, so the pill keeps its width when it flips. */}
          <span className={cn(stateClass, copied && "invisible")}>
            <Copy aria-hidden strokeWidth={1.25} className={iconClass} />
            <span className="hidden md:inline">{label}</span>
          </span>
          <span className={cn(stateClass, !copied && "invisible")}>
            <Check aria-hidden strokeWidth={1.25} className={iconClass} />
            <span className="hidden md:inline">{copiedLabel}</span>
          </span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
