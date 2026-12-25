import { ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Dictionary } from "@/data/dictionary";

type Props = { title: string; details?: string; demo?: string; github?: string; t: Dictionary["projects"]; className?: string };

const link =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-muted/40 px-4 text-sm font-medium transition-colors duration-300 hover:border-sky hover:text-sky";

/** Acessos diretos de um projeto. Só aparece o que existir. */
export function ProjectLinks({ title, details, demo, github, t, className = "" }: Props) {
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer" aria-label={`${t.live}: ${title}`} className={link}>
          <ArrowUpRight aria-hidden className="size-4 text-sky" /> {t.live}
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" aria-label={`GitHub: ${title}`} className={link}>
          <GitHubIcon aria-hidden className="size-4 text-sky" /> GitHub
        </a>
      )}
      {details && (
        <Link href={details} aria-label={`${t.details}: ${title}`} className={link}>
          <FileText aria-hidden className="size-4 text-sky" /> {t.details}
        </Link>
      )}
    </div>
  );
}
