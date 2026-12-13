import { contact } from "@/content/site";
import type { Locale } from "@/i18n/config";

/** WhatsApp chat link with a message pre-filled in the active language. */
export function whatsappHref(lang: Locale, message?: string): string {
  const text = message ?? contact.whatsappPrefill[lang];
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const emailAddress = (): string =>
  `${contact.email.user}@${contact.email.domain}`;

export function mailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${emailAddress()}${query ? `?${query}` : ""}`;
}
