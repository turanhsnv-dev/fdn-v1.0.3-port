"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const HOVER_INTENT_MS = 150;
const CENTRED_RATIO = 0.6;

interface PreviewHandlers {
  onPointerEnter: (event: PointerEvent) => void;
  onPointerLeave: () => void;
}

/**
 * Decides which single card may play its muted preview.
 * Mouse: the card hovered for 150ms. Touch: the card most in view inside the
 * rail. Cards opt in with `data-preview-id`; without previews nothing runs.
 */
export function usePreview(
  root: RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const intent = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const rail = root.current;
    if (!enabled || !rail) return;
    if (matchMedia(FINE_POINTER).matches || matchMedia(REDUCED_MOTION).matches) return;

    const cards = [...rail.querySelectorAll<HTMLElement>("[data-preview-id]")];
    const ratios = new Map<Element, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => ratios.set(entry.target, entry.intersectionRatio));

        // Of the cards mostly on screen, the one nearest the centre plays.
        const centre = window.innerWidth / 2;
        let nearest: HTMLElement | null = null;
        let nearestDistance = Infinity;

        cards.forEach((card) => {
          if ((ratios.get(card) ?? 0) < CENTRED_RATIO) return;
          const rect = card.getBoundingClientRect();
          const distance = Math.abs(rect.left + rect.width / 2 - centre);
          if (distance < nearestDistance) {
            nearest = card;
            nearestDistance = distance;
          }
        });

        setActiveId((nearest as HTMLElement | null)?.dataset.previewId ?? null);
      },
      { threshold: [0, CENTRED_RATIO, 1] },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [root, enabled]);

  useEffect(() => () => clearTimeout(intent.current), []);

  const hoverHandlers = (id: string): PreviewHandlers => ({
    onPointerEnter: (event) => {
      if (event.pointerType !== "mouse" || matchMedia(REDUCED_MOTION).matches) return;
      clearTimeout(intent.current);
      intent.current = setTimeout(() => setActiveId(id), HOVER_INTENT_MS);
    },
    onPointerLeave: () => {
      clearTimeout(intent.current);
      setActiveId((current) => (current === id ? null : current));
    },
  });

  return { activeId, hoverHandlers };
}
