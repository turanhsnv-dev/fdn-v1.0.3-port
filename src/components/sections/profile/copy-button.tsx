"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

import { pillClass } from "@/components/primitives";

import { Roll } from "./roll";

interface CopyButtonProps {
  /** Plain text placed on the clipboard. */
  text: string;
  label: string;
  copiedLabel: string;
  failedLabel: string;
  className?: string;
}

const FEEDBACK_MS = 2000;

/** For browsers and in-app webviews without the async Clipboard API. */
function copyWithSelection(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.append(field);
  field.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or insecure context — try the selection route.
  }
  return copyWithSelection(text);
}

/** Copies the stats and confirms for two seconds, visibly and to screen readers. */
export function CopyButton({
  text,
  label,
  copiedLabel,
  failedLabel,
  className,
}: CopyButtonProps) {
  /* `result` keeps the last outcome so its label can still roll out after `visible` drops. */
  const [feedback, setFeedback] = useState<{
    visible: boolean;
    result: "copied" | "failed";
  } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleClick() {
    const copied = await copyText(text);
    setFeedback({ visible: true, result: copied ? "copied" : "failed" });

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setFeedback((current) => (current ? { ...current, visible: false } : current));
    }, FEEDBACK_MS);
  }

  const failed = feedback?.result === "failed";
  const message = failed ? failedLabel : copiedLabel;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={pillClass({ variant: "outline", size: "md", className })}
      >
        <span className="text-mask">
          <Roll
            className="justify-items-center"
            rolled={feedback !== null}
            showing={feedback?.visible ? "second" : "first"}
            first={label}
            second={
              <span className="inline-flex items-center gap-1.5">
                {message}
                {failed ? null : <Check aria-hidden className="size-4" />}
              </span>
            }
          />
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {feedback?.visible ? message : ""}
      </span>
    </>
  );
}
