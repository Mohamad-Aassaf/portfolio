"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { dictionary } from "@/data/dictionary";
import type { Lang } from "@/lib/i18n";
import type { Photo } from "@/lib/photo";

type Props = { photos: Photo[]; index?: number; lang: Lang; className?: string; children: ReactNode };

/** Envolve uma imagem: ao clicar, abre em tela cheia, com as outras do mesmo grupo. */
export function Lightbox({ photos, index = 0, lang, className = "", children }: Props) {
  const [open, setOpen] = useState(false);
  const label = `${dictionary[lang].lightbox.open}: ${photos[index].alt[lang]}`;
  return (
    <>
      <button type="button" aria-label={label} onClick={() => setOpen(true)} className={`cursor-zoom-in text-left ${className}`}>
        {children}
      </button>
      {open && <Viewer photos={photos} start={index} lang={lang} onClose={() => setOpen(false)} />}
    </>
  );
}

const control =
  "grid size-12 place-items-center rounded-full border border-line bg-ink/80 text-text transition-colors hover:border-sky hover:text-sky";

function Viewer({ photos, start, lang, onClose }: { photos: Photo[]; start: number; lang: Lang; onClose: () => void }) {
  const t = dictionary[lang].lightbox;
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [current, setCurrent] = useState(start);
  const [zoomed, setZoomed] = useState(false);
  const photo = photos[current];
  const several = photos.length > 1;

  // <dialog> já cuida do Esc e do foco, que volta para a imagem ao fechar.
  useEffect(() => dialog.current?.showModal(), []);

  const go = (step: number) => {
    if (!several) return;
    setZoomed(false);
    setCurrent((value) => (value + step + photos.length) % photos.length);
  };

  const handleKey = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  const handleClick = (event: MouseEvent) => {
    if (!(event.target as Element).closest("img, button")) dialog.current?.close();
  };

  const handleTouchStart = (event: TouchEvent) => {
    touchX.current = event.touches.length === 1 && !zoomed ? event.touches[0].clientX : null;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    if (touchX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={t.label}
      onClose={onClose}
      onKeyDown={handleKey}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="page-in fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none grid-rows-[auto_minmax(0,1fr)_auto] bg-ink/95 text-text open:grid"
    >
      <div className="flex items-center justify-between p-3 sm:p-5">
        <p className="pl-2 font-mono text-sm text-muted">{several && `${current + 1} / ${photos.length}`}</p>
        <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className={control}><X aria-hidden /></button>
      </div>

      {/* Ampliada, a imagem passa da tela e a área rola. `safe` evita cortar o começo. */}
      <div className={`grid px-3 [place-content:safe_center] sm:px-20 ${zoomed ? "overflow-auto" : "overflow-hidden"}`}>
        <Image
          key={photo.src}
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt[lang]}
          quality={90}
          sizes={zoomed ? `${photo.width}px` : "100vw"}
          loading="eager"
          onClick={() => setZoomed(!zoomed)}
          style={zoomed ? { width: `min(${photo.width}px, 220vw)` } : undefined}
          className={`rounded-lg ${zoomed ? "h-auto max-w-none cursor-zoom-out" : "max-h-[calc(100dvh-10.5rem)] w-auto max-w-full cursor-zoom-in object-contain"}`}
        />
      </div>

      <div className="flex min-h-20 items-center justify-center gap-4 px-3 py-3 sm:gap-6">
        {several && <button type="button" aria-label={t.previous} onClick={() => go(-1)} className={`${control} shrink-0`}><ChevronLeft aria-hidden /></button>}
        <p aria-live="polite" className="max-w-[60ch] text-center text-sm text-muted">{photo.alt[lang]}</p>
        {several && <button type="button" aria-label={t.next} onClick={() => go(1)} className={`${control} shrink-0`}><ChevronRight aria-hidden /></button>}
      </div>
    </dialog>
  );
}
