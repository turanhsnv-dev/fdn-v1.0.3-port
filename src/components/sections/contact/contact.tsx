import { FadeIn, RuleDraw } from "@/components/motion";
import { SectionTitle, Slate } from "@/components/primitives";
import { contactSection, type ChannelId } from "@/content/contact";
import { contact, ui } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { emailAddress, mailtoHref, whatsappHref } from "@/lib/contact";

import { BriefSheet } from "./brief-sheet";
import { ChannelRow } from "./channel-row";
import { CopyButton } from "./copy-button";
import { resolve } from "./localize";

interface ContactProps {
  lang: Locale;
}

const TITLE_ID = "contact-title";

/** The back cover: a full-viewport oxblood panel where every row is a way to book. */
export function Contact({ lang }: ContactProps) {
  const copy = resolve(contactSection, lang);
  const address = emailAddress();
  const handle = `@${contact.instagram.handle}`;

  const links: Record<ChannelId, { href: string; detail?: string; external: boolean }> = {
    whatsapp: { href: whatsappHref(lang), external: true },
    email: { href: mailtoHref(), detail: address, external: false },
    instagram: { href: contact.instagram.url, detail: handle, external: true },
  };

  return (
    <section
      id="contact"
      data-surface="oxblood"
      aria-labelledby={TITLE_ID}
      className="flex min-h-svh flex-col"
    >
      <div className="shell section-y flex flex-1 flex-col">
        <FadeIn as="p" className="flex items-center gap-2.5">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-dot" />
          <Slate>{copy.availability}</Slate>
        </FadeIn>

        <SectionTitle
          id={TITLE_ID}
          size="display"
          text={copy.title}
          className="mt-5 md:mt-8"
        />

        <div className="grid-editorial mt-auto gap-y-12 pt-12 md:pt-24">
          <ul className="relative col-span-full md:col-span-7">
            {copy.channels.map((channel, index) => {
              const link = links[channel.id];

              return (
                <ChannelRow
                  key={channel.id}
                  index={index}
                  label={channel.label}
                  detail={link.detail ?? channel.detail ?? ""}
                  verbatim={Boolean(link.detail)}
                  href={link.href}
                  newTabHint={link.external ? copy.newTab : undefined}
                >
                  {channel.id === "email" ? (
                    <CopyButton
                      value={address}
                      label={ui.copy[lang]}
                      copiedLabel={ui.copied[lang]}
                      description={`${ui.copy[lang]}: ${address}`}
                    />
                  ) : null}
                </ChannelRow>
              );
            })}
            <li aria-hidden>
              <RuleDraw delay={copy.channels.length * 0.08} />
            </li>
          </ul>

          <FadeIn
            delay={0.16}
            className="col-span-full flex flex-col gap-10 md:col-span-4 md:col-start-9 md:justify-between md:py-7"
          >
            <ul className="space-y-3 text-soft">
              {copy.notes.map((note) => (
                <li key={note} className="flex gap-3.5">
                  <span
                    aria-hidden
                    className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-dot"
                  />
                  {note}
                </li>
              ))}
            </ul>

            <div>
              <BriefSheet lang={lang} copy={copy.brief} closeLabel={ui.close[lang]} />
              <p className="mt-4 max-w-[36ch] text-sm leading-normal text-soft">
                {copy.brief.triggerNote}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
