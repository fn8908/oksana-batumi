// Статьи-гайды: content/stati/<slug>.<lang>.md
// Шапка файла: строки "title: ...", "description: ...", "date: YYYY-MM-DD", "category: ..." (рубрика из lib/sections.ts,
// без неё - "polezno"), затем строка "---" и текст.
// Текст: "## " - подзаголовок, "### " - подзаголовок поменьше (вопрос со знаком "?" попадает в разметку вопросов-ответов), "- " - список, "1. " - нумерованный список, "| a | b |" - таблица,
// [текст](ссылка) - ссылка, **жирный**, пустая строка - новый абзац.
import fs from "node:fs";
import path from "node:path";

export const ARTICLE_LANGS = ["ru", "en", "ka"] as const;
export type ArticleLang = (typeof ARTICLE_LANGS)[number];

export type Article = {
  slug: string;
  lang: ArticleLang;
  title: string;
  description: string;
  date: string;
  category: string;
  image?: string; // картинка-инфографика: шапка "image: /stati/<slug>.png"
  body: string;
};

const DIR = path.join(process.cwd(), "content", "stati");

export function getArticles(lang: string): Article[] {
  if (!ARTICLE_LANGS.includes(lang as ArticleLang)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(`.${lang}.md`))
    .map((f) => parse(f.replace(`.${lang}.md`, ""), lang as ArticleLang, fs.readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(lang: string, slug: string): Article | undefined {
  return getArticles(lang).find((a) => a.slug === slug);
}

export function parse(slug: string, lang: ArticleLang, raw: string): Article {
  const [head, ...rest] = raw.split("\n---\n");
  const meta = Object.fromEntries(
    head.split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()])
  );
  return { slug, lang, title: meta.title, description: meta.description, date: meta.date, category: meta.category || "polezno", image: meta.image || undefined, body: rest.join("\n---\n").trim() };
}

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; rows: string[][] };

export function blocks(body: string): Block[] {
  const out: Block[] = [];
  for (const chunk of body.split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines[0].startsWith("## ") || lines[0].startsWith("### ")) {
      const h3 = lines[0].startsWith("### ");
      out.push({ type: h3 ? "h3" : "h2", text: lines[0].slice(h3 ? 4 : 3) });
      if (lines.length > 1) out.push(...blocks(lines.slice(1).join("\n")));
    } else if (lines.every((l) => l.startsWith("- "))) {
      out.push({ type: "ul", items: lines.map((l) => l.slice(2)) });
    } else if (lines.every((l) => /^\d+\.\s/.test(l))) {
      out.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\.\s/, "")) });
    } else if (lines.every((l) => l.startsWith("|"))) {
      out.push({
        type: "table",
        rows: lines
          .filter((l) => !/^\|[\s\-|:]+\|$/.test(l))
          .map((l) => l.slice(1, -1).split("|").map((c) => c.trim())),
      });
    } else {
      out.push({ type: "p", text: lines.join(" ") });
    }
  }
  return out;
}

// Вопросы-ответы для разметки FAQPage: подзаголовок "### ...?" и абзацы под ним
export function faq(body: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  let open = false;
  for (const b of blocks(body)) {
    if (b.type === "h3" && b.text.endsWith("?")) {
      out.push({ q: b.text, a: "" });
      open = true;
    } else if (open && b.type === "p") {
      const last = out[out.length - 1];
      last.a = (last.a + " " + b.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "")).trim();
    } else if (b.type === "h2" || b.type === "h3") {
      open = false;
    }
  }
  return out.filter((x) => x.a);
}

export function faqJsonLd(body: string) {
  const items = faq(body);
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}
