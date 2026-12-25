import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { TimelineLine } from "@/components/animations/TimelineLine";
import { Lightbox } from "@/components/ui/Lightbox";
import type { Dictionary } from "@/data/dictionary";
import { academic, professional, type Experience } from "@/data/experience";
import type { Lang } from "@/lib/i18n";

export function Journey({ lang, t }: { lang: Lang; t: Dictionary["experience"] }) {
  return (
    <section id="experience" className="shell py-28 lg:py-40">
      <Reveal>
        <h2 className="headline">{t.title}</h2>
      </Reveal>
      <Timeline title={t.professional} items={professional} lang={lang} />
      <Timeline title={t.academic} items={academic} lang={lang} />
    </section>
  );
}

function Timeline({ title, items, lang }: { title: string; items: Experience[]; lang: Lang }) {
  return (
    <div className="mt-20 lg:mt-28">
      <Reveal>
        <h3 className="text-3xl font-medium tracking-tight lg:text-4xl">{title}</h3>
      </Reveal>

      <div className="relative mt-12 lg:mt-16">
        <TimelineLine />
        <ol className="space-y-16 lg:space-y-24">
          {items.map((item) => (
            <li key={item.title.en} className="relative pl-8 md:pl-0">
              <span aria-hidden className="absolute top-2 -left-[5px] size-[11px] rounded-full border-2 border-sky bg-ink md:left-[calc(33.333%-5px)]" />
              <Reveal className="grid gap-x-12 gap-y-3 md:grid-cols-3">
                <div className="md:pt-1 md:pr-4">
                  <p className="font-mono text-sm text-sky">{item.period[lang]}</p>
                  {item.logos && (
                    <div className="mt-5 flex flex-wrap items-center gap-6">
                      {item.logos.map((logo) => (
                        <Image key={logo.src} src={logo.src} width={logo.width} height={logo.height} alt={logo.name} unoptimized className={logo.className} />
                      ))}
                    </div>
                  )}
                </div>
                <div className="md:col-span-2 md:pl-6">
                  <h4 className="font-display text-2xl leading-tight font-medium tracking-tight lg:text-3xl">{item.title[lang]}</h4>
                  <p className="mt-2 text-text">{item.place[lang]}</p>
                  {item.description && <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">{item.description[lang]}</p>}
                  {item.photos && (
                    <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {item.photos.map((photo, index, photos) => (
                        <Lightbox key={photo.src} photos={photos} index={index} lang={lang}>
                          <Image
                            src={photo.src}
                            width={photo.width}
                            height={photo.height}
                            alt=""
                            sizes="(min-width: 768px) 260px, 45vw"
                            className="aspect-4/3 w-full rounded-xl border border-line object-cover transition-colors hover:border-sky/50"
                          />
                        </Lightbox>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
