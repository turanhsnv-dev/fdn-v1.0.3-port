"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Dialog } from "radix-ui";

import { DURATION, EASE_EDITORIAL } from "@/components/motion";
import { Slate } from "@/components/primitives";
import type { Locale } from "@/i18n/config";
import { emailAddress, mailtoHref } from "@/lib/contact";
import { pad2 } from "@/lib/format";

import { LanguageSwitch } from "./language-switch";
import { Wordmark } from "./wordmark";

/** From this width up the masthead shows its links inline. */
const DESKTOP_QUERY = "(min-width: 48rem)";

/** Entrance timing (seconds): the links follow the panel, the rows follow the links. */
const LINKS_DELAY = 0.2;
const ROWS_DELAY = 0.5;
const ITEM_STAGGER = 0.08;

export interface MenuLink {
  href: string;
  label: string;
}

export interface MenuChannel {
  label: string;
  value: string;
  href: string;
}

export interface MenuLabels {
  open: string;
  close: string;
  home: string;
  description: string;
  navigation: string;
  language: string;
  channels: string;
  email: string;
  /** Mono sign-off at the foot of the menu, e.g. "Reklam modeli · Bakı". */
  footer: string;
  year: string;
}

interface MobileMenuProps {
  lang: Locale;
  links: readonly MenuLink[];
  whatsapp: MenuChannel;
  instagram: MenuChannel;
  labels: MenuLabels;
}

const textButton =
  "-mr-3 inline-flex h-11 items-center px-3 font-sans text-sm font-medium text-fg";

/** "Menyu" text button and the full-screen paper menu it opens (phones only). */
export function MobileMenu({ lang, links, whatsapp, instagram, labels }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // The menu has no desktop form: never leave it open (and the page locked) after a resize.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={`${textButton} md:hidden`}>{labels.open}</Dialog.Trigger>

      <Dialog.Portal>
        {/* Invisible, but it is what locks page scroll behind the menu. */}
        <Dialog.Overlay className="fixed inset-0 z-50" />
        <Dialog.Content
          data-surface="paper"
          className="menu-panel fixed inset-0 z-50 flex flex-col outline-none"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            closeButton.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">{labels.open}</Dialog.Title>
          <Dialog.Description className="sr-only">{labels.description}</Dialog.Description>

          {/* Mirrors the masthead, so "Menyu" appears to turn into "Bağla" in place. */}
          <div className="shrink-0 border-b border-rule">
            <div className="shell grid h-14 grid-cols-[1fr_auto] items-center">
              <a
                href="#top"
                aria-label={labels.home}
                onClick={close}
                className="inline-flex h-11 items-center justify-self-start"
              >
                <Wordmark />
              </a>
              <div className="flex items-center gap-2">
                <LanguageSwitch lang={lang} label={labels.language} onSelect={close} />
                <Dialog.Close ref={closeButton} className={textButton}>
                  {labels.close}
                </Dialog.Close>
              </div>
            </div>
          </div>

          <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
            <div className="shell flex min-h-full flex-col pt-9 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <nav aria-label={labels.navigation}>
                <ul>
                  {links.map((link, index) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={close}
                        className="flex items-baseline gap-3 py-2 font-display text-[clamp(2.75rem,13vw,4.5rem)] leading-none tracking-[-0.02em]"
                      >
                        <Slate className="w-6 shrink-0">{pad2(index + 1)}</Slate>
                        <span className="text-mask">
                          <motion.span
                            data-reveal
                            className="inline-block"
                            initial={{ y: "115%" }}
                            animate={{ y: "0%" }}
                            transition={{
                              duration: DURATION.text,
                              ease: EASE_EDITORIAL,
                              delay: LINKS_DELAY + index * ITEM_STAGGER,
                            }}
                          >
                            {link.label}
                          </motion.span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-12">
                <Slate as="p" className="pb-3">
                  {labels.channels}
                </Slate>
                <ul className="border-b border-rule">
                  {[
                    { ...whatsapp, external: true },
                    // Assembled here, in the browser: the address is never in the served HTML.
                    {
                      label: labels.email,
                      value: emailAddress(),
                      href: mailtoHref(),
                      external: false,
                    },
                    { ...instagram, external: true },
                  ].map((channel, index) => (
                    <motion.li
                      key={channel.label}
                      data-reveal
                      className="border-t border-rule"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: DURATION.fade,
                        ease: EASE_EDITORIAL,
                        delay: ROWS_DELAY + index * ITEM_STAGGER,
                      }}
                    >
                      <a
                        href={channel.href}
                        onClick={close}
                        target={channel.external ? "_blank" : undefined}
                        rel={channel.external ? "noopener noreferrer" : undefined}
                        className="flex min-h-14 items-center justify-between gap-4"
                      >
                        <span className="text-[0.9375rem] font-medium">{channel.label}</span>
                        <span className="flex min-w-0 items-center gap-2 text-sm text-soft">
                          <span className="truncate">{channel.value}</span>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.25}
                            className="size-4 shrink-0 text-fg"
                          />
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <Slate as="div" className="flex justify-between gap-4 pt-4">
                  <span>{labels.footer}</span>
                  <span>{labels.year}</span>
                </Slate>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
