// Le site existe en deux langues : anglais (/) et français (/fr/).
export type Lang = "en" | "fr";

// Un texte s'écrit { en: "...", fr: "..." }, ou simplement "..." s'il est le même dans les deux langues.
export type Text = string | { en: string; fr: string };

// Même structure, avec les textes d'une seule langue
export type Localized<T> = T extends { en: infer U; fr: unknown }
  ? U
  : T extends (infer Item)[]
    ? Localized<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localized<T[Key]> }
      : T;

export function localize<T>(value: T, lang: Lang): Localized<T> {
  const pick = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(pick);
    if (typeof v !== "object" || v === null) return v;
    if ("en" in v && "fr" in v) return v[lang];
    return Object.fromEntries(Object.entries(v).map(([key, item]) => [key, pick(item)]));
  };
  return pick(value) as Localized<T>;
}

export const getLang = (locale: string | undefined): Lang => (locale === "fr" ? "fr" : "en");
