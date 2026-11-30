import { notFound } from "next/navigation";
import type { Locale } from "./locale";

export function routeLocale(lang: string): Locale {
  if (lang !== "en" && lang !== "id") notFound();
  return lang;
}
