import type { Lang, Text } from "@/lib/i18n";

type Props = { items: (string | Text)[]; lang: Lang; label: string };

export function Tags({ items, lang, label }: Props) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2 font-mono text-[0.8125rem] text-muted">
      {items.map((item) => {
        const name = typeof item === "string" ? item : item[lang];
        return <li key={name} className="rounded-md border border-line px-2.5 py-1">{name}</li>;
      })}
    </ul>
  );
}
