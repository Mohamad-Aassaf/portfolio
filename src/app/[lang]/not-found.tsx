"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonClass } from "@/components/ui/Button";
import { dictionary } from "@/data/dictionary";

export default function NotFound() {
  const lang = usePathname().startsWith("/pt") ? "pt" : "en";
  const t = dictionary[lang].notFound;

  return (
    <div className="shell flex min-h-svh flex-col items-start justify-center">
      <h1 className="headline">{t.title}</h1>
      <p className="mt-5 text-lg text-muted">{t.text}</p>
      <Link href={`/${lang}`} className={`${buttonClass()} mt-8`}>{t.back}</Link>
    </div>
  );
}
