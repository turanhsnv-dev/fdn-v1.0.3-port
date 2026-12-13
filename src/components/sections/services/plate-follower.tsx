"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface PlateFollowerProps {
  /** One frame per row, in row order. Rows carry `data-follow-index`. */
  frames: readonly ReactNode[];
  children: ReactNode;
  className?: string;
}

/** Share of the remaining distance covered per 60fps frame. */
const LERP = 0.14;
const FRAME_MS = 1000 / 60;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Decorative only: while a mouse is over the list, a small frame trails the
 * pointer and shows the plate of the row underneath. Nothing is rendered for
 * touch or reduced motion, and the rAF loop runs only while hovering.
 */
export function PlateFollower({ frames, children, className }: PlateFollowerProps) {
  const followerRef = useRef<HTMLDivElement>(null);
  const motion = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, time: 0, frame: 0 });
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);

  function tick(now: number) {
    const state = motion.current;
    // Frame-rate independent easing, so 120Hz screens do not move twice as fast.
    const ease = 1 - Math.pow(1 - LERP, (now - state.time) / FRAME_MS);
    state.time = now;
    state.x += (state.targetX - state.x) * ease;
    state.y += (state.targetY - state.y) * ease;

    const follower = followerRef.current;
    if (follower) {
      follower.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
    }
    state.frame = requestAnimationFrame(tick);
  }

  function handleEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia(REDUCED_MOTION).matches) return;

    const state = motion.current;
    // Start under the pointer instead of flying in from the last position.
    state.x = state.targetX = event.clientX;
    state.y = state.targetY = event.clientY;
    state.time = performance.now();
    cancelAnimationFrame(state.frame);
    state.frame = requestAnimationFrame(tick);
    setVisible(true);
  }

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    motion.current.targetX = event.clientX;
    motion.current.targetY = event.clientY;
  }

  function handleOver(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const row = (event.target as Element).closest<HTMLElement>("[data-follow-index]");
    if (row) setActive(Number(row.dataset.followIndex));
  }

  function handleLeave() {
    cancelAnimationFrame(motion.current.frame);
    setVisible(false);
  }

  return (
    <div
      className={cn("relative isolate", className)}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerOver={handleOver}
      onPointerLeave={handleLeave}
    >
      {children}
      <div
        ref={followerRef}
        aria-hidden
        className="service-follower"
        data-visible={visible ? "" : undefined}
      >
        <div className="service-follower__frame">
          {frames.map((frame, index) => (
            <div
              key={index}
              className="service-follower__plate"
              data-active={index === active ? "" : undefined}
            >
              {frame}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
