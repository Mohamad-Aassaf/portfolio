import { Reveal } from "@/components/animations/Reveal";
import type { Dictionary } from "@/data/dictionary";
import { logos } from "@/data/logos";
import { skills } from "@/data/skills";
import type { Lang } from "@/lib/i18n";

export function Skills({ lang, t }: { lang: Lang; t: Dictionary["skills"] }) {
  return (
    <section id="skills" className="border-y border-line bg-panel/50 py-28 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="headline">{t.title}</h2>
        </Reveal>
        <div className="mt-16 lg:mt-24">
          {skills.map((group) => (
            <Reveal key={group.title.en}>
              <div className="grid gap-5 border-t border-line py-9 lg:grid-cols-12 lg:py-12">
                <h3 className="text-muted lg:col-span-4 lg:pt-2 lg:text-lg">{group.title[lang]}</h3>
                <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-2xl lg:col-span-8 lg:gap-x-10 lg:text-4xl lg:tracking-tight">
                  {group.items.map((item) => (
                    <li key={item.en} className="flex items-center gap-3">
                      {logos[item.en] && (
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-[0.85em] shrink-0 text-sky">
                          <path d={logos[item.en]} />
                        </svg>
                      )}
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
