import type { Metadata } from "next";
import { site } from "@/data/site";
import type { Lang } from "@/lib/i18n";

/** Metadados iguais para todas as páginas. `path` vem depois do idioma, como "/projects/x". */
export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, "pt-BR": `/pt${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "pt" ? "pt_BR" : "en_US",
      url: `/${lang}${path}`,
      title,
      description,
      images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image" },
  };
}
