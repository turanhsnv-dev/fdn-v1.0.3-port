"use client";

import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface BookingBarFrameProps {
  /** Accessible name of the bar. */
  label: string;
  children: ReactNode;
}

const lastEntry = (entries: IntersectionObserverEntry[]) => entries[entries.length - 1];

/**
 * Slides the bar in once the cover (`#top`) has scrolled away and back out
 * when the contact section arrives. Open dialogs hide it through CSS.
 */
export function BookingBarFrame({ label, children }: BookingBarFrameProps) {
  const [pastCover, setPastCover] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const cover = document.getElementById("top");
    const contact = document.getElementById("contact");
    const observers: IntersectionObserver[] = [];
    let frame = 0;

    if (cover) {
      const observer = new IntersectionObserver(
        (entries) => setPastCover(!lastEntry(entries).isIntersecting),
        // Gone = fully under the masthead.
        { rootMargin: "-56px 0px 0px 0px" },
      );
      observer.observe(cover);
      observers.push(observer);
    } else {
      // No cover on this page: nothing to wait for.
      frame = requestAnimationFrame(() => setPastCover(true));
    }

    if (contact) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = lastEntry(entries);
          // In view, or already scrolled past (the colophon below it).
          setAtContact(entry.isIntersecting || entry.boundingClientRect.top < 0);
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      observer.observe(contact);
      observers.push(observer);
    }

    return () => {
      cancelAnimationFrame(frame);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const shown = pastCover && !atContact;

  return (
    <nav
      aria-label={label}
      data-surface="darkroom"
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-rule pb-[env(safe-area-inset-bottom)] transition-transform duration-600 ease-editorial motion-reduce:transition-none md:hidden",
        // Radix marks <body> while any dialog or sheet is open.
        "[body[data-scroll-locked]_&]:translate-y-full",
        !shown && "translate-y-full",
      )}
    >
      {children}
    </nav>
  );
}
