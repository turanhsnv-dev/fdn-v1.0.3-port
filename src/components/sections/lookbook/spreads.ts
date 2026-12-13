/**
 * The lookbook's composition: three magazine spreads on the 12-column grid.
 * Frames from the content file are poured into these slots in order, so the
 * layout is art direction and the content stays a plain list.
 */

export interface FrameSlot {
  /** Desktop position on the spread's grid (offsets in `cqw` scale with it). */
  place: string;
  /** Phone treatment: edge to edge, or inset 20% from one side. */
  mobile: "bleed" | "inset-left" | "inset-right";
  /** `sizes` for the real photo. */
  sizes: string;
  /** Sits on top of a neighbour, so it carries no crop marks. */
  overlaps?: boolean;
  /** Caption hangs from the right edge (keeps clear of an overlapping frame). */
  captionEnd?: boolean;
}

export const SPREADS: readonly (readonly FrameSlot[])[] = [
  // A — a large 4:5 with a small square dropped beside it.
  [
    {
      place: "md:col-span-6 md:col-start-1 md:row-start-1",
      mobile: "bleed",
      sizes: "(min-width: 768px) 46vw, 100vw",
    },
    {
      place: "md:col-span-3 md:col-start-8 md:row-start-1 md:mt-[19cqw]",
      mobile: "inset-right",
      sizes: "(min-width: 768px) 22vw, 80vw",
    },
  ],
  // B — a wide frame, a portrait pulled up over its corner, a third set low.
  [
    {
      place: "md:col-span-10 md:col-start-3 md:row-start-1",
      mobile: "bleed",
      sizes: "(min-width: 768px) 78vw, 100vw",
      captionEnd: true,
    },
    {
      place: "md:relative md:z-10 md:col-span-4 md:col-start-1 md:row-start-2 md:-mt-[13cqw]",
      mobile: "inset-left",
      sizes: "(min-width: 768px) 30vw, 80vw",
      overlaps: true,
    },
    {
      place: "md:col-span-3 md:col-start-9 md:row-start-2 md:mt-[6cqw]",
      mobile: "bleed",
      sizes: "(min-width: 768px) 22vw, 100vw",
    },
  ],
  // C — three portraits stepping down.
  [
    {
      place: "md:col-span-3 md:col-start-2 md:row-start-1",
      mobile: "inset-right",
      sizes: "(min-width: 768px) 22vw, 80vw",
    },
    {
      place: "md:col-span-3 md:col-start-6 md:row-start-1 md:mt-[4cqw]",
      mobile: "bleed",
      sizes: "(min-width: 768px) 22vw, 100vw",
    },
    {
      place: "md:col-span-3 md:col-start-10 md:row-start-1 md:mt-[8cqw]",
      mobile: "inset-left",
      sizes: "(min-width: 768px) 22vw, 80vw",
    },
  ],
];

export const SLOT_COUNT = SPREADS.reduce((count, spread) => count + spread.length, 0);

/** Phones show this many frames, then a "view all" control. */
export const MOBILE_FRAME_COUNT = 6;
