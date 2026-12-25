import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Lightbox } from "@/components/ui/Lightbox";
import type { Dictionary } from "@/data/dictionary";
import { events, highlight, otherEvents, type EventItem } from "@/data/events";
import type { Lang } from "@/lib/i18n";

export function Events({ lang, t }: { lang: Lang; t: Dictionary["events"] }) {
  const [main, ...others] = highlight.photos;
  return (
    <section id="events" className="border-t border-line bg-panel/50 py-28 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="headline">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">{t.intro}</p>
        </Reveal>

        <Reveal className="mt-16 grid items-center gap-8 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Lightbox photos={highlight.photos} lang={lang} className="block w-full">
              <Image src={main.src} width={main.width} height={main.height} alt="" sizes="(min-width: 1024px) 720px, 92vw" className="w-full rounded-2xl border border-line" />
            </Lightbox>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-sky">{highlight.place}</p>
            <h3 className="mt-3 text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.05] font-medium tracking-tight">{highlight.title[lang]}</h3>
            <p className="mt-5 leading-relaxed text-muted">{highlight.description[lang]}</p>
            <ul className="mt-6">
              {highlight.awards.map((award) => (
                <li key={award.title.en} className="border-t border-line py-4">
                  <p className="font-display text-xl">{award.title[lang]}</p>
                  <p className="mt-1 text-muted">{award.text[lang]}</p>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {others.map((photo, index) => (
                <Lightbox key={photo.src} photos={highlight.photos} index={index + 1} lang={lang}>
                  <Image src={photo.src} width={photo.width} height={photo.height} alt="" sizes="(min-width: 1024px) 240px, 46vw" className="aspect-4/3 w-full rounded-xl border border-line object-cover" />
                </Lightbox>
              ))}
            </div>
          </div>
        </Reveal>

        {/* As duas primeiras ocupam meia largura; as outras três, um terço. */}
        <ul className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-28 lg:grid-cols-6">
          {events.map((event) => (
            <li key={event.title.en} className="lg:col-span-2 lg:first:col-span-3 lg:nth-2:col-span-3">
              <Reveal><EventCard event={event} lang={lang} /></Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-24 lg:mt-32">
          <h3 className="text-3xl font-medium tracking-tight lg:text-4xl">{t.more}</h3>
          <ul className="mt-8">
            {otherEvents.map(({ title, place, description, photos }) => (
              <li key={title.en} className="flex items-center gap-5 border-t border-line py-5 sm:gap-8">
                <Lightbox photos={photos} lang={lang} className="shrink-0">
                  <Image src={photos[0].src} width={photos[0].width} height={photos[0].height} alt="" sizes="96px" className="size-20 rounded-lg border border-line object-cover sm:size-24" />
                </Lightbox>
                <div className="grid flex-1 gap-1 lg:grid-cols-2 lg:gap-8">
                  <div>
                    <h4 className="font-display text-xl">{title[lang]}</h4>
                    {place && <p className="mt-1 text-sm text-sky">{place}</p>}
                  </div>
                  <p className="text-muted">{description[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function EventCard({ event: { title, place, description, photos }, lang }: { event: EventItem; lang: Lang }) {
  return (
    <>
      <Lightbox photos={photos} lang={lang} className="relative block w-full overflow-hidden rounded-xl border border-line transition-colors hover:border-sky/50">
        <Image
          src={photos[0].src}
          width={photos[0].width}
          height={photos[0].height}
          alt=""
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 46vw, 92vw"
          className={`aspect-3/2 w-full object-cover ${photos[0].width > photos[0].height ? "object-[50%_20%]" : ""}`}
        />
        {photos.length > 1 && (
          <span aria-hidden className="absolute right-3 bottom-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs">1 / {photos.length}</span>
        )}
      </Lightbox>
      <h3 className="mt-5 text-2xl leading-tight font-medium tracking-tight">{title[lang]}</h3>
      {place && <p className="mt-1 text-sm text-sky">{place}</p>}
      <p className="mt-3 leading-relaxed text-muted">{description[lang]}</p>
    </>
  );
}
