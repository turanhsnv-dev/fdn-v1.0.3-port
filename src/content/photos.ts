import type { ImageMedia } from "./types";

/**
 * Fidan's photographs, as dropped in `public/media/fidan-images/`.
 * Content files pick frames from here with `photo(n, focal)`, so a photo's
 * path, size and description live in one place.
 */

interface Photo {
  width: number;
  height: number;
  alt: { az: string; en: string };
}

const photos: Record<number, Photo> = {
  1: {
    width: 1151,
    height: 1600,
    alt: { az: "Fidan restoranda", en: "Fidan at a restaurant" },
  },
  2: {
    width: 1084,
    height: 1600,
    alt: { az: "Fidan — yaxın plan portret", en: "Close-up portrait of Fidan" },
  },
  3: {
    width: 1179,
    height: 1568,
    alt: {
      az: "Fidan şəhər fonunda, əlində çiçək dəstəsi",
      en: "Fidan with a bouquet against the city skyline",
    },
  },
  4: {
    width: 1179,
    height: 1504,
    alt: { az: "Fidan lavanda sahəsində", en: "Fidan in a lavender field" },
  },
  5: {
    width: 1148,
    height: 1600,
    alt: {
      az: "Fidan axşam işığında, qırmızı donda",
      en: "Fidan in a red dress at night",
    },
  },
  6: {
    width: 1107,
    height: 1600,
    alt: {
      az: "Fidan küçədə, tam boy",
      en: "Full-length portrait of Fidan on the street",
    },
  },
  7: {
    width: 1170,
    height: 1592,
    alt: { az: "Fidan krem rəngli sviterdə", en: "Fidan in a cream cardigan" },
  },
  8: {
    width: 1179,
    height: 1563,
    alt: {
      az: "Fidan kafedə, yan baxış",
      en: "Fidan at a café, glancing aside",
    },
  },
  9: {
    width: 1146,
    height: 1600,
    alt: { az: "Fidan qara donda", en: "Fidan in a black dress" },
  },
  10: {
    width: 1085,
    height: 1600,
    alt: { az: "Fidan tədbirdə", en: "Fidan at an event" },
  },
  11: {
    width: 1179,
    height: 1511,
    alt: { az: "Fidan — portret", en: "Portrait of Fidan" },
  },
  12: {
    width: 1158,
    height: 1600,
    alt: {
      az: "Fidan ağ donda, küçədə",
      en: "Fidan in a white dress on the street",
    },
  },
  13: {
    width: 1179,
    height: 1557,
    alt: {
      az: "Fidan gün batımında, ağ donda",
      en: "Fidan in a white dress at sunset",
    },
  },
  14: {
    width: 1179,
    height: 1554,
    alt: { az: "Fidan təbəssümlə", en: "Fidan smiling" },
  },
};

/** An `ImageMedia` for photo `n`; `focal` is a CSS `object-position` that keeps her in the crop. */
export function photo(n: number, focal?: string): ImageMedia {
  const p = photos[n];
  if (!p) throw new Error(`No photo f-${n} in content/photos.ts`);
  return {
    kind: "image",
    src: `/media/fidan-images/f-${n}.jpeg`,
    alt: p.alt,
    width: p.width,
    height: p.height,
    focal,
  };
}
