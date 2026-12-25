import type { CSSProperties } from "react";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import type { Dictionary } from "@/data/dictionary";
import { site } from "@/data/site";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section id="home" className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-16">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_72%_42%,rgb(37_99_235/0.3),transparent_70%)]" />
      {/* No celular a escultura fica acima do texto; no computador, na metade direita. */}
      <div className="relative min-h-44 flex-1 max-lg:[@media(max-height:500px)]:hidden mask-[linear-gradient(to_top,transparent,black_22%)] lg:absolute lg:top-16 lg:right-0 lg:bottom-0 lg:w-[48%] lg:mask-[linear-gradient(to_right,transparent,black_12%)]">
        <div className="absolute inset-0"><HeroVisual /></div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/4 bg-linear-to-t from-ink via-ink/40 to-transparent lg:block" />

      {/* O texto fica por cima da escultura, mas só ele recebe o mouse: o espaço vazio deixa arrastar. */}
      <div className="shell pointer-events-none relative pt-3 pb-8 *:pointer-events-auto *:w-fit lg:my-auto lg:py-0">
        <h1 className="font-semibold">
          <span className="rise block text-xl tracking-tight lg:text-3xl" style={delay(0.45)}>{site.name}</span>{" "}
          <span className="mt-3 block text-[clamp(1.9rem,10vw,5.25rem)] leading-[0.92] tracking-[-0.03em] uppercase lg:mt-5 lg:text-[clamp(3rem,min(5.2vw,12svh),5.25rem)]">
            <span className="rise block" style={delay(0.55)}>{t.title[0]}</span>{" "}
            <span className="rise block" style={delay(0.65)}>{t.title[1]}</span>
          </span>
        </h1>
        <div className="rise mt-4 max-w-xl lg:mt-6 lg:max-w-[min(34rem,46vw)]" style={delay(0.8)}>
          <p className="font-mono text-[0.8125rem] leading-relaxed text-sky lg:text-[0.9375rem]">{t.areas}</p>
          <p className="mt-4 font-display text-lg leading-snug lg:mt-6 lg:text-2xl">{t.tagline}</p>
          <p className="mt-3 leading-relaxed text-muted lg:text-lg">{t.intro}</p>
        </div>
        <div className="rise mt-6 flex flex-wrap gap-2.5 max-sm:*:px-4.5 max-sm:*:text-[0.9375rem] lg:mt-9" style={delay(0.95)}>
          <ButtonLink href="#projects">{t.primary}</ButtonLink>
          <ButtonLink href="#contact" variant="secondary">{t.secondary}</ButtonLink>
        </div>
      </div>

      <a href="#about" className="absolute right-[clamp(1.25rem,4vw,3.5rem)] bottom-8 hidden items-center gap-3 text-sm text-muted transition hover:text-text lg:flex">
        {t.scroll}
        <span aria-hidden className="block h-12 w-px overflow-hidden bg-line">
          <span className="block h-full bg-sky [animation:scroll-hint_2.4s_var(--ease-cinema)_infinite]" />
        </span>
      </a>
    </section>
  );
}
