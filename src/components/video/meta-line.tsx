import { Fragment } from "react";

import { Slate } from "@/components/primitives";

import type { MetaPart } from "./types";

interface MetaLineProps {
  parts: MetaPart[];
  separator?: string;
  as?: "p" | "span";
  className?: string;
}

/** Mono credit line built from parts: "ƏTİR · 2026 · BAŞ ROL". */
export function MetaLine({
  parts,
  separator = " · ",
  as = "p",
  className,
}: MetaLineProps) {
  return (
    <Slate as={as} className={className}>
      {parts.map((part, index) => (
        <Fragment key={`${part.text}-${index}`}>
          {index > 0 ? (part.joiner ?? separator) : null}
          <span lang={part.lang} className={part.keepCase ? "normal-case" : undefined}>
            {part.text}
          </span>
        </Fragment>
      ))}
    </Slate>
  );
}
