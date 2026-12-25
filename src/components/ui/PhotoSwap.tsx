"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import type { Lang } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

const INTERVAL = 4500;

/** Capa do evento: com mais de uma foto, elas se alternam. O clique abre a que está visível. */
export function PhotoSwap({ photos, lang }: { photos: Photo[]; lang: Lang }) {
  const box = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (photos.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Pausa com o mouse em cima, com o foco do teclado ou com a foto ampliada.
    const pause = `:has(:focus-visible, dialog[open])${matchMedia("(hover: hover)").matches ? ", :hover" : ""}`;
    const timer = setInterval(() => {
      if (!box.current?.matches(pause)) setCurrent((value) => (value + 1) % photos.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div ref={box}>
      <Lightbox photos={photos} index={current} lang={lang} className="relative block aspect-3/2 w-full overflow-hidden rounded-xl border border-line transition-colors hover:border-sky/50">
        {photos.map((photo, index) => (
          <Image
            key={photo.src}
            src={photo.src}
            fill
            alt=""
            sizes="(min-width: 1024px) 600px, (min-width: 640px) 46vw, 92vw"
            className={`object-cover transition-opacity duration-1000 ${photo.width > photo.height ? "object-[50%_20%]" : ""} ${index === current ? "" : "opacity-0"}`}
          />
        ))}
        {photos.length > 1 && (
          <span aria-hidden className="absolute right-3 bottom-3 rounded-full bg-ink/85 px-3 py-1 font-mono text-xs">{current + 1} / {photos.length}</span>
        )}
      </Lightbox>
    </div>
  );
}
