export const langs = ["en", "pt"] as const;
export type Lang = (typeof langs)[number];

/** Texto que existe nos dois idiomas. */
export type Text = Record<Lang, string>;

export const htmlLang: Text = { en: "en", pt: "pt-BR" };

export function isLang(value: string): value is Lang {
  return langs.includes(value as Lang);
}
