import { locales, type Locale, type Localized } from "@/i18n/config";

/** The same shape with every `{ az, en }` leaf replaced by one language's string. */
export type Resolved<T> =
  T extends Localized<string>
    ? string
    : T extends readonly (infer Item)[]
      ? readonly Resolved<Item>[]
      : T extends object
        ? { [Key in keyof T]: Resolved<T[Key]> }
        : T;

const isLocalized = (value: object): value is Localized<string> =>
  locales.every(
    (locale) => typeof (value as Record<string, unknown>)[locale] === "string",
  );

/**
 * Resolves a whole content object for one language on the server, so client
 * components receive plain strings (and never ship the other language).
 */
export function resolve<T>(value: T, lang: Locale): Resolved<T> {
  if (Array.isArray(value)) {
    return value.map((item) => resolve(item, lang)) as Resolved<T>;
  }
  if (typeof value === "object" && value !== null) {
    if (isLocalized(value)) return value[lang] as Resolved<T>;
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolve(item, lang)]),
    ) as Resolved<T>;
  }
  return value as Resolved<T>;
}
