import { Download, Mail } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import type { Dictionary } from "@/data/dictionary";
import { site } from "@/data/site";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  const links = [
    { label: "LinkedIn", detail: site.name, href: site.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", detail: "Mohamad-Aassaf", href: site.github, Icon: GitHubIcon },
    { label: t.email, detail: site.email, href: `mailto:${site.email}`, Icon: Mail },
    { label: t.cv, detail: t.cvNote, href: t.cvFile, Icon: Download },
  ];

  return (
    <section id="contact" className="shell py-28 lg:py-40">
      <Reveal>
        <h2 className="max-w-[18ch] text-[clamp(2.5rem,6.4vw,5.75rem)] leading-none font-medium tracking-[-0.04em]">
          {t.title}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12">
        <ul className="lg:col-span-5">
          {links.map(({ label, detail, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                download={href === t.cvFile || undefined}
                {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="group flex items-center gap-5 border-t border-line py-5"
              >
                <Icon aria-hidden className="size-7 shrink-0 text-sky transition-colors group-hover:text-text" />
                <span className="min-w-0">
                  <span className="block font-display text-xl transition-colors group-hover:text-sky">{label}</span>
                  <span className="block truncate text-sm text-muted">{detail}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm t={t.form} />
        </div>
      </div>
    </section>
  );
}
