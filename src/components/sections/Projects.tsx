import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Dictionary } from "@/data/dictionary";
import { moreProjects, projects } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

const featured = projects.filter((project) => !project.compact);
const compact = projects.filter((project) => project.compact);

export function Projects({ lang, t }: { lang: Lang; t: Dictionary["projects"] }) {
  return (
    <section id="projects" className="border-t border-line bg-linear-to-b from-panel/60 to-ink py-28 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="headline">{t.title}</h2>
          <p className="mt-5 max-w-xl text-lg text-muted">{t.intro}</p>
        </Reveal>
        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} lang={lang} t={t} flipped={index % 2 === 1} />
          ))}
        </div>

        <Reveal className="mt-28 lg:mt-40">
          <h3 className="text-3xl font-medium tracking-tight lg:text-4xl">{t.more}</h3>
          <ul className="mt-8">
            {moreProjects.map((project) => (
              <li key={project.title} className="grid gap-3 border-t border-line py-7 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <h4 className="font-display text-xl">{project.title}</h4>
                  <p className="mt-1 font-mono text-[0.8125rem] text-muted">{project.technologies}</p>
                </div>
                <p className="max-w-[52ch] text-muted lg:col-span-5">{project.description[lang]}</p>
                <div className="flex gap-6 lg:col-span-3 lg:justify-end">
                  {project.demo && <TextLink href={project.demo} label={t.live} project={project.title} />}
                  <TextLink href={project.github} label={t.code} project={project.title} />
                </div>
              </li>
            ))}
            {compact.map((project) => (
              <li key={project.slug} className="grid gap-3 border-t border-line py-7 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <h4 className="font-display text-xl">{project.title[lang]}</h4>
                  <p className="mt-1 font-mono text-[0.8125rem] text-muted">{project.category[lang]}</p>
                </div>
                <p className="max-w-[52ch] text-muted lg:col-span-5">{project.description[lang]}</p>
                <div className="flex lg:col-span-3 lg:justify-end">
                  <Link
                    href={`/${lang}/projects/${project.slug}`}
                    aria-label={`${t.view}: ${project.title[lang]}`}
                    className="inline-flex items-center gap-1.5 self-start py-1 transition-colors hover:text-sky"
                  >
                    {t.view} <ArrowUpRight aria-hidden className="size-4 text-sky" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function TextLink({ href, label, project }: { href: string; label: string; project: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label}: ${project}`}
      className="inline-flex items-center gap-1.5 self-start py-1 transition-colors hover:text-sky"
    >
      {label} <ArrowUpRight aria-hidden className="size-4 text-sky" />
    </a>
  );
}
