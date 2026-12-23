import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import type { Dictionary } from "@/data/dictionary";
import { events } from "@/data/events";
import type { Lang } from "@/lib/i18n";

export function Events({ lang, t }: { lang: Lang; t: Dictionary["events"] }) {
  return (
    <section id="events" className="border-t border-line bg-panel/50 py-28 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="headline">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">{t.intro}</p>
        </Reveal>

        {/* Colunas em vez de grid: as fotos ficam inteiras, cada uma na sua proporção. */}
        <ul className="mt-16 gap-8 sm:columns-2 lg:mt-24 lg:columns-3">
          {events.map(({ title, place, description, photos: [main, ...others] }) => (
            <li key={title.en} className="mb-12 break-inside-avoid">
              <Reveal>
                <Image
                  src={main.src}
                  width={main.width}
                  height={main.height}
                  alt={main.alt[lang]}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
                  className="w-full rounded-xl border border-line"
                />
                {others.length > 0 && (
                  <div className="mt-2 grid grid-cols-2 gap-2 *:only:col-span-2 *:only:aspect-4/3">
                    {others.map((photo) => (
                      <Image
                        key={photo.src}
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photo.alt[lang]}
                        sizes="(min-width: 1024px) 200px, 46vw"
                        className="aspect-square w-full rounded-xl border border-line object-cover"
                      />
                    ))}
                  </div>
                )}
                <h3 className="mt-5 text-2xl leading-tight font-medium tracking-tight">{title[lang]}</h3>
                {place && <p className="mt-1 text-sm text-sky">{place}</p>}
                <p className="mt-3 leading-relaxed text-muted">{description[lang]}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
