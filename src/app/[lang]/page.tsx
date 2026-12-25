import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Events } from "@/components/sections/Events";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Intro } from "@/components/ui/Intro";
import { dictionary } from "@/data/dictionary";
import { site } from "@/data/site";
import { isLang } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionary[lang];

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t.hero.title.join(" "),
    url: site.url,
    sameAs: [site.linkedin, site.github],
  };

  return (
    <>
      <Intro />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero t={t.hero} />
      <About lang={lang} t={t.about} />
      <Projects lang={lang} t={t.projects} />
      <Journey lang={lang} t={t.experience} />
      <Events lang={lang} t={t.events} />
      <Skills lang={lang} t={t.skills} />
      <Contact t={t.contact} />
    </>
  );
}
