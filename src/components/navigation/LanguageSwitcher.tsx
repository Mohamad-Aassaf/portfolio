"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/ui/Flag";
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
          className="flex h-8 min-w-10 items-center justify-center gap-2 rounded-full text-muted sm:px-3 transition hover:text-text aria-[current]:bg-text aria-[current]:text-ink"
        >
          <Flag lang={option} className="h-4 w-6 rounded-[3px]" />
          {/* No celular fica só a bandeira, para caber ao lado do nome. */}
          <span className="hidden sm:inline">{option.toUpperCase()}</span>
        </Link>
      ))}
    </div>
  );
}
