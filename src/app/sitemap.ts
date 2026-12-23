import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { langs } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: { en: `${site.url}/en${path}`, "pt-BR": `${site.url}/pt${path}` } },
    })),
  );
}
