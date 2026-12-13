/** 70 → "1:10" */
export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** 172 cm → "5′8″" */
export function cmToFeetInches(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  return `${Math.floor(totalInches / 12)}′${totalInches % 12}″`;
}

/** 84 cm → 33 (inches, rounded to the nearest half) */
export function cmToInches(cm: number): number {
  return Math.round((cm / 2.54) * 2) / 2;
}

/** 7 → "07" (slate / index numbering) */
export const pad2 = (value: number): string => String(value).padStart(2, "0");
