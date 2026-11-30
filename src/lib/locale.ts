export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];

export function localePath(locale: Locale, path = "/") {
  if (locale === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}
