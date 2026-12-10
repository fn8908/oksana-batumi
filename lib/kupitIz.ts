// Страницы для покупателей из других стран: /<lang>/kupit-iz/<slug>
// Текст: content/kupit-iz/<slug>.<lang>.md (формат как у статей, см. lib/articles.ts)
import fs from "node:fs";
import path from "node:path";
import { parse, type Article, type ArticleLang } from "@/lib/articles";

export const KUPIT_IZ: { slug: string; langs: string[]; subject: string }[] = [
  { slug: "izrailya", langs: ["ru", "he", "en"], subject: "Заявка со страницы для Израиля" },
  { slug: "baltii", langs: ["ru", "en", "lv", "et", "lt"], subject: "Заявка со страницы для Балтии" },
  { slug: "ukrainy", langs: ["uk", "ru"], subject: "Заявка со страницы для Украины" },
  { slug: "kazahstana", langs: ["ru"], subject: "Заявка со страницы для Казахстана" },
];

export function getKupitIz(lang: string, slug: string): Article | undefined {
  const p = KUPIT_IZ.find((x) => x.slug === slug);
  if (!p || !p.langs.includes(lang)) return undefined;
  const file = path.join(process.cwd(), "content", "kupit-iz", `${slug}.${lang}.md`);
  if (!fs.existsSync(file)) return undefined;
  return parse(slug, lang as ArticleLang, fs.readFileSync(file, "utf8"));
}
