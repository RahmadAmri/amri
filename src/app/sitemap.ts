import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/config";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL.href },
    ...PROJECTS.map(({ id }) => ({
      url: new URL(`projects/${id}`, SITE_URL).href,
    })),
  ];
}
