import Image from "next/image";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { Tags } from "@/components/ui/Tags";
import type { Dictionary } from "@/data/dictionary";
import type { Lang } from "@/lib/i18n";

export function About({ lang, t }: { lang: Lang; t: Dictionary["about"] }) {
  return (
    <section id="about" className="shell py-28 lg:py-44">
      <Reveal>
        <h2 className="max-w-[17ch] text-[clamp(2.5rem,7vw,6.25rem)] leading-[0.98] font-medium tracking-[-0.04em]">
          {t.title}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-16 lg:mt-28 lg:grid-cols-12">
        <Parallax className="lg:col-span-5" distance={24}>
          <Image
            src="/images/portrait.jpg"
            width={880}
            height={1100}
            alt={t.photo}
            sizes="(min-width: 1024px) 500px, 92vw"
            className="w-full rounded-2xl border border-line"
          />
          <Image
            src="/images/desafio-gc.jpg"
            width={1200}
            height={900}
            alt={t.photoChallenge}
            sizes="(min-width: 1024px) 500px, 92vw"
            className="mt-4 w-full rounded-2xl border border-line"
          />
        </Parallax>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            {t.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? "text-xl text-text" : ""}>{paragraph}</p>
            ))}
          </div>
          <h3 className="mt-12 mb-5 font-display text-xl">{t.areasTitle}</h3>
          <Tags items={t.areas} lang={lang} label={t.areasTitle} />
          <dl className="mt-14">
          {t.highlights.map((item) => (
            <Reveal key={item.title}>
              <div className="grid gap-1 border-t border-line py-6 sm:grid-cols-2 sm:gap-8">
                <dt className="font-display text-xl">{item.title}</dt>
                <dd className="text-muted">{item.text}</dd>
              </div>
            </Reveal>
          ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
