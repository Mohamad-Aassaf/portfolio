"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { htmlLang, langs, type Lang } from "@/lib/i18n";

/** Troca o idioma sem sair da página atual. */
export function LanguageSwitcher({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname();

  return (
    <div role="group" aria-label={label} className="flex rounded-full border border-line p-1 font-mono text-[0.8125rem]">
      {langs.map((option) => (
        <Link
          key={option}
          href={pathname.replace(/^\/[^/]+/, `/${option}`)}
          hrefLang={htmlLang[option]}
          lang={htmlLang[option]}
          aria-label={option === "en" ? "English" : "Português"}
          aria-current={option === lang ? "true" : undefined}
          scroll={false}
          className="grid h-8 min-w-10 place-items-center rounded-full text-muted transition hover:text-text aria-[current]:bg-text aria-[current]:text-ink"
        >
          {option.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
