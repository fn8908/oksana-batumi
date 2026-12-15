// Тексты разделов "Услуги" (content/uslugi) и страниц-справок (content/info): <slug>.<lang>.md
// Шапка как у статей (lib/articles.ts) плюс необязательные строки:
//   stat: число | подпись            (карточки с цифрами)
//   step: название | текст           (шаги)
//   h1: заголовок на странице, если он отличается от title
import fs from "node:fs";
import path from "node:path";
import { isSectionLang } from "@/lib/sections";

export type Page = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  date: string;
  stats: string[][];
  steps: string[][];
  body: string;
};

export function getPage(dir: "uslugi" | "info", lang: string, slug: string): Page | undefined {
  if (!isSectionLang(lang)) return undefined;
  const file = path.join(process.cwd(), "content", dir, `${slug}.${lang}.md`);
  if (!fs.existsSync(file)) return undefined;
  const [head, ...rest] = fs.readFileSync(file, "utf8").split("\n---\n");
  const p: Page = { slug, title: "", h1: "", description: "", date: "", stats: [], steps: [], body: rest.join("\n---\n").trim() };
  for (const line of head.split("\n")) {
    const key = line.slice(0, line.indexOf(":")).trim();
    const value = line.slice(line.indexOf(":") + 1).trim();
    if (key === "stat") p.stats.push(value.split("|").map((s) => s.trim()));
    else if (key === "step") p.steps.push(value.split("|").map((s) => s.trim()));
    else if (key === "title" || key === "h1" || key === "description" || key === "date") p[key] = value;
  }
  if (!p.h1) p.h1 = p.title;
  return p;
}

// Первый абзац текста - для плиток и карты сайта
export function lead(p: Page): string {
  return p.body.split(/\n\s*\n/)[0].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}
