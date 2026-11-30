import type { Metadata } from "next";
import { PROFILE } from "./config";
import { localePath, type Locale } from "./locale";

export const SITE_URL = new URL(
  "/",
  process.env.SITE_URL || "https://amri-nine.vercel.app",
);
export const PERSON_ID = new URL("#person", SITE_URL).href;
export function languageAlternates(path: string) {
  const en = new URL(localePath("en", path), SITE_URL).href;
  const id = new URL(localePath("id", path), SITE_URL).href;
  return { en, id, "x-default": en };
}

const shareImage = {
  url: new URL("/assets/rahmad-maulidi-amri.jpg", SITE_URL).href,
  width: 1200,
  height: 630,
  alt: PROFILE.name,
};

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const languages = languageAlternates(path);
  const url = languages[locale];
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? "en_US" : "id_ID",
      siteName: PROFILE.name,
      url,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
