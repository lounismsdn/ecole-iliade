export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export const otherLocale = (locale: Locale): Locale => (locale === "fr" ? "ar" : "fr");

/** Same page, other language: /fr/formations/x → /ar/formations/x. */
export function switchLocalePath(pathname: string, next: Locale): string {
  const parts = pathname.split("/");
  if (parts[1] && isLocale(parts[1])) {
    parts[1] = next;
    return parts.join("/") || `/${next}`;
  }
  return `/${next}${pathname === "/" ? "" : pathname}`;
}

/** Localised path helper: href("fr", "/formations") → "/fr/formations". */
export function href(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

export type Localized<T = string> = Record<Locale, T>;
