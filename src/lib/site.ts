import type { Metadata } from "next";
import { PROFILE } from "./config";

export const SITE_URL = new URL(
  "/",
  process.env.SITE_URL || "https://amri-nine.vercel.app",
);
export const PERSON_ID = new URL("#person", SITE_URL).href;
export const PROFILE_TITLE = `${PROFILE.name} | Full-Stack Developer in Jakarta`;
export const PROFILE_DESCRIPTION = `Explore ${PROFILE.name}’s developer portfolio. Based in Jakarta, he builds web applications with React, Next.js, Node.js, and PostgreSQL.`;

const shareImage = {
  url: new URL("/assets/rahmad-maulidi-amri.jpg", SITE_URL).href,
  width: 1200,
  height: 630,
  alt: PROFILE.name,
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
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
