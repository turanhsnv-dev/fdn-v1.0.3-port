export interface EmphasisSegment {
  text: string;
  /** True when the text was wrapped in *asterisks* in the content file. */
  em: boolean;
}

/** One whitespace-delimited word; it can mix roman and italic parts. */
export type EmphasisWord = EmphasisSegment[];

/**
 * Splits a content string into words, keeping track of the parts written
 * between asterisks. Emphasis may cover several words ("*two words*"), one
 * word, or only part of one ("Haqqım*da*", "*edək*.").
 */
export function parseEmphasisWords(input: string): EmphasisWord[] {
  const words: EmphasisWord[] = [];
  let current: EmphasisWord = [];

  const endWord = () => {
    if (current.length > 0) words.push(current);
    current = [];
  };

  input.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    const em = chunk.length > 2 && chunk.startsWith("*") && chunk.endsWith("*");
    const text = em ? chunk.slice(1, -1) : chunk;

    text.split(/(\s+)/).forEach((piece) => {
      if (piece === "") return;
      if (/^\s+$/.test(piece)) endWord();
      else current.push({ text: piece, em });
    });
  });
  endWord();

  return words;
}

/** Flat list of segments, for inline (non-animated) rendering. */
export const parseEmphasis = (input: string): EmphasisSegment[] =>
  input
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((chunk) => {
      const em = chunk.length > 2 && chunk.startsWith("*") && chunk.endsWith("*");
      return { text: em ? chunk.slice(1, -1) : chunk, em };
    });

/** The same string without emphasis markers (for metadata and aria labels). */
export const stripEmphasis = (input: string): string => input.replace(/\*/g, "");
