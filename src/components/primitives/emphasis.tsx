import { parseEmphasis } from "@/lib/emphasis";

interface EmphasisProps {
  /** Content string; the parts between *asterisks* are set in italic. */
  text: string;
}

/** Inline text with its *emphasised* parts rendered as <em>. */
export function Emphasis({ text }: EmphasisProps) {
  return parseEmphasis(text).map((segment, index) =>
    segment.em ? <em key={index}>{segment.text}</em> : segment.text,
  );
}
