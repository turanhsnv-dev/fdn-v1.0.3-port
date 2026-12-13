/** Shared motion constants — keep every reveal on the same two curves. */

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;
export const EASE_TURN = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  micro: 0.2,
  ui: 0.35,
  fade: 0.6,
  text: 0.9,
  plate: 1.2,
} as const;

/** Reveals fire once, slightly after the element has entered the viewport. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
