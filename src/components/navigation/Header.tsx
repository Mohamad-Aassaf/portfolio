"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/data/dictionary";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { Lang } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const sections = ["home", "about", "projects", "experience", "events", "skills", "contact"] as const;

export function Header({ lang, t }: { lang: Lang; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const visible = useActiveSection(sections, pathname);
  const active = pathname.includes("/projects/") ? "projects" : visible;

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link href={`/${lang}`} aria-label={`Mohamad Assaf, ${t.home}`} className="font-display text-xl font-bold tracking-tight whitespace-nowrap max-[359px]:text-base">
          <span className="text-sky">M</span>ohamad <span className="text-sky">A</span>ssaf
        </Link>

        <nav
          id="site-nav"
          aria-label={t.label}
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-ink px-5 pt-6 lg:static lg:block lg:h-auto lg:overflow-visible lg:bg-transparent lg:p-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-6 xl:gap-8">
            {sections.map((id) => (
              <li key={id}>
                <Link
                  href={`/${lang}#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? "true" : undefined}
                  className="group relative block border-b border-line py-4 font-display text-3xl text-text transition-colors lg:border-0 lg:py-2 lg:font-sans lg:text-sm lg:text-muted lg:hover:text-text lg:aria-[current]:text-text"
                >
                  {t[id]}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 hidden h-px origin-left scale-x-0 bg-sky transition-transform duration-500 ease-cinema group-aria-[current]:scale-x-100 lg:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} label={t.language} />
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
