import { PillLink } from "@/components/primitives";
import { chrome } from "@/content/chrome";
import { contact, nav, site, ui } from "@/content/site";
import { t, type Locale } from "@/i18n/config";
import { whatsappHref } from "@/lib/contact";

import { LanguageSwitch } from "./language-switch";
import { MastheadFrame } from "./masthead-frame";
import { MobileMenu } from "./mobile-menu";

interface MastheadProps {
  lang: Locale;
}

/**
 * Site masthead. Desktop: wordmark · section links · AZ / EN and the booking
 * pill. Phones: wordmark · AZ / EN · "Menyu".
 */
export function Masthead({ lang }: MastheadProps) {
  const links = nav.map((item) => ({
    href: `#${item.id}`,
    label: t(item.label, lang),
  }));
  const homeLabel = t(chrome.homeLabel, lang);
  const navLabel = t(chrome.navLabel, lang);
  const languageLabel = t(chrome.languageLabel, lang);

  return (
    <MastheadFrame homeLabel={homeLabel}>
      <nav aria-label={navLabel} className="hidden md:block">
        <ul className="flex items-center">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative inline-flex h-11 items-center px-3 text-[0.6875rem] font-medium tracking-[0.14em] uppercase lg:tracking-[0.18em] after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-350 after:ease-editorial fine:hover:after:scale-x-100 lg:px-4 lg:after:inset-x-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-end gap-2 md:gap-5">
        <LanguageSwitch lang={lang} label={languageLabel} />
        <PillLink href="#contact" size="md" className="hidden md:inline-flex">
          {t(ui.book, lang)}
        </PillLink>
        <MobileMenu
          lang={lang}
          links={links}
          whatsapp={{
            label: t(chrome.menu.whatsappLabel, lang),
            value: t(chrome.menu.whatsappAction, lang),
            href: whatsappHref(lang),
          }}
          instagram={{
            label: t(chrome.menu.instagramLabel, lang),
            value: `@${contact.instagram.handle}`,
            href: contact.instagram.url,
          }}
          labels={{
            open: t(ui.menu, lang),
            close: t(ui.close, lang),
            home: homeLabel,
            description: t(chrome.menu.description, lang),
            navigation: navLabel,
            language: languageLabel,
            channels: t(chrome.menu.channelsTitle, lang),
            email: t(chrome.menu.emailLabel, lang),
            footer: `${t(site.role, lang)} · ${t(site.city, lang)}`,
            year: String(site.year),
          }}
        />
      </div>
    </MastheadFrame>
  );
}
