import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Tilt";
import { Tags } from "@/components/ui/Tags";
import type { Dictionary } from "@/data/dictionary";
import type { Project } from "@/data/projects";
import type { Lang } from "@/lib/i18n";
import { ProjectCover } from "./ProjectCover";

type Props = { project: Project; lang: Lang; t: Dictionary["projects"]; flipped: boolean };

export function ProjectCard({ project, lang, t, flipped }: Props) {
  return (
    <Reveal>
      {/* O link do título cobre o cartão inteiro (after:inset-0). */}
      <article className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <Tilt className="aspect-16/10 overflow-hidden rounded-2xl border border-line transition-colors duration-500 group-hover:border-sky/50">
            <ProjectCover
              project={project}
              lang={lang}
              className="transition-transform duration-[1.2s] ease-cinema group-hover:scale-[1.04]"
            />
          </Tilt>
        </div>

        <div className="lg:col-span-5">
          <p className="text-sm text-sky">{project.category[lang]}</p>
          <h3 className="mt-3 text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.05] font-medium tracking-tight">
            <Link href={`/${lang}/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10">
              {project.title[lang]}
            </Link>
          </h3>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{project.description[lang]}</p>
          {project.team && <p className="mt-4 max-w-[52ch] leading-relaxed">{project.team[lang]}</p>}
          <div className="mt-6">
            <Tags items={project.technologies} lang={lang} label={t.technologies} />
          </div>
          <p aria-hidden className="mt-8 inline-flex items-center gap-2 font-medium">
            {t.view}
            <ArrowUpRight className="size-5 text-sky transition-transform duration-500 ease-cinema group-hover:translate-x-1 group-hover:-translate-y-1" />
          </p>
        </div>
      </article>
    </Reveal>
  );
}
