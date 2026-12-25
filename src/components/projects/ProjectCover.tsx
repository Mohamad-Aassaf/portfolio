/** Capa de cada projeto: telas de celular lado a lado ou a primeira tela larga. */
import Image from "next/image";
import type { Project } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

const background = "bg-[radial-gradient(circle_at_70%_20%,#1a3364,#0c1629_65%)]";

type Props = { project: Project; lang: Lang; className?: string };

export function ProjectCover({ project: { screenshots }, lang, className = "" }: Props) {
  const phones = screenshots.filter(({ width, height }) => height > width);
  if (phones.length > 0) {
    return (
      <div className={`flex h-full w-full items-center justify-center gap-[4%] p-[5%] ${background} ${className}`}>
        {phones.map((photo) => (
          <Image key={photo.src} src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[lang]} sizes="(min-width: 1024px) 220px, 28vw" className="h-full w-auto min-w-0 rounded-xl object-contain" />
        ))}
      </div>
    );
  }
  const [{ src, alt }] = screenshots;
  return (
    <div className={`relative h-full w-full ${className}`}>
      <Image src={src} fill alt={alt[lang]} quality={90} sizes="(min-width: 1024px) 720px, 92vw" className="object-cover object-left-top" />
    </div>
  );
}
