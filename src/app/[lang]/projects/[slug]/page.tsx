import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { ButtonLink } from "@/components/ui/Button";
import { Tags } from "@/components/ui/Tags";
import { dictionary } from "@/data/dictionary";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { isLang, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { Photo } from "@/lib/photo";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLang(lang) || !project) return {};
  return pageMetadata(lang, `/projects/${slug}`, `${project.title[lang]} | ${site.name}`, project.description[lang]);
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLang(lang) || !project) notFound();

  const t = dictionary[lang].projects;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { github, demo, screenshots, video, teamPhoto } = project;
  const [main, ...others] = screenshots.filter(({ width, height }) => width > height);

  return (
    <article className="pt-28 lg:pt-36">
      <header className="shell">
        <Link href={`/${lang}#projects`} className="inline-flex items-center gap-2 py-2 text-muted transition hover:text-text">
          <ArrowLeft aria-hidden className="size-4" /> {t.back}
        </Link>
        <h1 className="mt-6 text-[clamp(2.75rem,8vw,7rem)] max-[410px]:text-[10.8vw] leading-[0.95] font-medium tracking-[-0.045em]">
          {project.title[lang]}
        </h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xl leading-relaxed">{project.description[lang]}</p>
            {project.team && <p className="leading-relaxed text-muted">{project.team[lang]}</p>}
          </div>
          <div className="space-y-6 lg:col-span-4 lg:col-start-9">
            <p className="text-sm text-sky">{project.category[lang]}</p>
            <Tags items={project.technologies} lang={lang} label={t.technologies} />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3 empty:hidden">
          {demo && <ButtonLink href={demo} target="_blank" rel="noreferrer">{t.demo} <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>}
          {github && <ButtonLink href={github} target="_blank" rel="noreferrer" variant="secondary">{t.github} <ArrowUpRight aria-hidden className="size-4" /></ButtonLink>}
        </div>
      </header>

      {/* Tela larga aparece inteira; telas de celular usam a capa. */}
      {main ? (
        <div className="shell mt-14 lg:mt-20">
          {video ? (
            <video
              src={video}
              poster={main.src}
              width={main.width}
              height={main.height}
              aria-label={main.alt[lang]}
              controls
              muted
              loop
              playsInline
              preload="none"
              className="h-auto w-full rounded-2xl border border-line"
            />
          ) : (
            <Screenshot photo={main} lang={lang} priority />
          )}
        </div>
      ) : (
        <div className="mt-14 h-[56vw] max-h-[42rem] min-h-72 border-y border-line lg:mt-20">
          <ProjectCover project={project} lang={lang} />
        </div>
      )}

      <section className="shell py-24 lg:py-32">
        <Reveal><h2 className="headline">{t.highlights}</h2></Reveal>
        <dl className="mt-12 grid gap-x-14 md:grid-cols-2">
          {project.highlights.map((item) => (
            <Reveal key={item.title.en} className="border-t border-line py-8">
              <dt className="font-display text-2xl">
                {item.github ? (
                  <a href={item.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-sky">
                    {item.title[lang]} <ArrowUpRight aria-hidden className="inline size-5 text-sky" />
                  </a>
                ) : (
                  item.title[lang]
                )}
              </dt>
              <dd className="mt-3 max-w-[48ch] leading-relaxed text-muted">{item.text[lang]}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {others.map((photo) => (
        <div key={photo.src} className="shell pb-24"><Screenshot photo={photo} lang={lang} /></div>
      ))}

      {teamPhoto && <div className="shell pb-24 lg:pb-32"><Screenshot photo={teamPhoto} lang={lang} /></div>}

      <section className="border-t border-line bg-panel/50 py-24 lg:py-32">
        <Reveal className="shell grid gap-10 lg:grid-cols-12">
          <h2 className="headline lg:col-span-5">{t.process}</h2>
          <div className="max-w-[62ch] space-y-6 text-lg leading-relaxed text-muted lg:col-span-6 lg:col-start-7">
            {project.process.map((paragraph) => <p key={paragraph.en}>{paragraph[lang]}</p>)}
            {project.note && <p className="text-sm">{project.note[lang]}</p>}
          </div>
        </Reveal>
      </section>

      <Link href={`/${lang}/projects/${next.slug}`} className="group block border-t border-line transition-colors hover:bg-panel">
        <div className="shell flex items-center justify-between gap-6 py-16 lg:py-24">
          <span>
            <span className="block text-muted">{t.next}</span>
            <span className="mt-2 block font-display text-[clamp(1.875rem,5vw,4rem)] leading-tight tracking-tight">{next.title[lang]}</span>
          </span>
          <ArrowRight aria-hidden className="size-10 shrink-0 text-sky transition-transform duration-500 ease-cinema group-hover:translate-x-3" />
        </div>
      </Link>
    </article>
  );
}

function Screenshot({ photo, lang, priority }: { photo: Photo; lang: Lang; priority?: boolean }) {
  return (
    <Image
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt[lang]}
      preload={priority}
      sizes="(min-width: 1344px) 1232px, 92vw"
      className="w-full rounded-2xl border border-line"
    />
  );
}
