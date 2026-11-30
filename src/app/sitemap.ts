import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/config";
import { locales } from "@/lib/locale";
import { languageAlternates } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getProjects("en").map(({ id }) => `/projects/${id}`)];
  return paths.flatMap((path) => {
    const languages = languageAlternates(path);
    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
