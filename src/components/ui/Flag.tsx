import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";

// Em SVG porque o Windows não mostra os emojis de bandeira.
// Cada idioma divide a bandeira em dois países: um em cima, à esquerda, e outro embaixo, à direita.

const usa = (
  <>
    <path fill="#fff" d="M0 0h24v16H0z" />
    <path stroke="#c8102e" strokeWidth="2.3" d="M0 1.15h24M0 5.7h24M0 10.3h24M0 14.85h24" />
    <path fill="#0a3161" d="M0 0h11v8H0z" />
    <path stroke="#fff" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="0 2.7" d="M1.6 2h8M1.6 4h8M1.6 6h8" />
  </>
);

const uk = (
  <>
    <path fill="#012169" d="M0 0h24v16H0z" />
    <path stroke="#fff" strokeWidth="3.2" d="m0 0 24 16M24 0 0 16" />
    <path stroke="#c8102e" strokeWidth="1.2" d="m0 0 24 16M24 0 0 16" />
    <path stroke="#fff" strokeWidth="5.4" d="M12 0v16M0 8h24" />
    <path stroke="#c8102e" strokeWidth="3.2" d="M12 0v16M0 8h24" />
  </>
);

const portugal = (
  <>
    <path fill="#da291c" d="M0 0h24v16H0z" />
    <path fill="#046a38" d="M0 0h9.6v16H0z" />
    <circle cx="9.6" cy="8" r="3.4" fill="#ffe900" />
    <path fill="#da291c" stroke="#fff" strokeWidth="0.7" d="M8 6.2h3.2v2.2a1.6 1.6 0 0 1-3.2 0z" />
  </>
);

const brazil = (
  <>
    <path fill="#009739" d="M0 0h24v16H0z" />
    <path fill="#fedd00" d="m12 1.6 10 6.4-10 6.4L2 8z" />
    <circle cx="12" cy="8" r="3.7" fill="#012169" />
  </>
);

const flags: Record<Lang, [ReactNode, ReactNode]> = { en: [usa, uk], pt: [portugal, brazil] };

export function Flag({ lang, className }: { lang: Lang; className?: string }) {
  const [top, bottom] = flags[lang];
  const clip = `flag-${lang}`;

  return (
    <svg viewBox="0 0 24 16" aria-hidden className={className}>
      <clipPath id={clip}><path d="M24 0v16H0z" /></clipPath>
      {top}
      <g clipPath={`url(#${clip})`}>{bottom}</g>
      <path stroke="#fff" strokeWidth="0.8" d="M24 0 0 16" />
    </svg>
  );
}
