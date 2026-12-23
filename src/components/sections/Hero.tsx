import type { CSSProperties } from "react";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { ButtonLink } from "@/components/ui/Button";
import type { Dictionary } from "@/data/dictionary";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section id="home" className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-16">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_72%_42%,rgb(37_99_235/0.3),transparent_70%)]" />
      <div className="absolute inset-x-0 top-16 h-[41svh] mask-[linear-gradient(to_top,transparent,black_22%)] lg:top-16 lg:bottom-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[62%] lg:mask-[linear-gradient(to_right,transparent,black_28%)]">
        <HeroVisual />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink via-ink/80 to-transparent lg:h-1/4 lg:via-ink/40" />

      {/* O texto fica por cima da escultura, mas só ele recebe o mouse: o espaço vazio deixa arrastar. */}
      <div className="shell pointer-events-none relative pb-10 *:pointer-events-auto *:w-fit lg:my-auto lg:pb-0">
        <h1 className="text-[clamp(3.1rem,min(9.6vw,19svh),9.5rem)] leading-[0.88] font-semibold tracking-[-0.03em] uppercase">
          <span className="rise block" style={delay(0.5)}>Mohamad</span>{" "}
          <span className="rise block" style={delay(0.6)}>Assaf</span>
        </h1>
        <div className="rise mt-6 max-w-xl lg:mt-8" style={delay(0.8)}>
          <p className="font-display text-2xl lg:text-3xl">{t.tagline}</p>
          <p className="mt-4 leading-relaxed text-muted lg:text-lg">{t.intro}</p>
          <p className="mt-4 font-mono text-[0.8125rem] leading-relaxed text-sky">{t.roles}</p>
        </div>
        <div className="rise mt-7 flex flex-wrap gap-3 lg:mt-9" style={delay(0.95)}>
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
