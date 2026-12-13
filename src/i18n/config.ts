export const locales = ["az", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "az";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A value that exists once per supported language. */
export type Localized<T = string> = Readonly<Record<Locale, T>>;

/** Picks the value for the active language. */
export const t = <T>(value: Localized<T>, lang: Locale): T => value[lang];

export const ogLocale: Localized = { az: "az_AZ", en: "en_US" };
