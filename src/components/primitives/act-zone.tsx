"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ActZoneProps {
  /** The act the whole page switches to while this zone crosses mid-screen. */
  act: "darkroom";
  children: ReactNode;
  className?: string;
}

/**
 * Turns the page to another "act" while the zone is in the middle of the
 * viewport — paper flips to ink as the reel arrives, and back on leave.
 * The colour cross-fade itself is pure CSS (see `body[data-act]`).
 */
export function ActZone({ act, children, className }: ActZoneProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = ref.current;
    if (!zone) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          document.body.dataset.act = act;
        } else if (document.body.dataset.act === act) {
          delete document.body.dataset.act;
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    observer.observe(zone);

    return () => {
      observer.disconnect();
      if (document.body.dataset.act === act) delete document.body.dataset.act;
    };
  }, [act]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
