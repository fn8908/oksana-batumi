// Раздел "Переезд в Грузию": /<lang>/pereezd и /<lang>/pereezd/<slug>
// Текст: content/pereezd/<slug>.<lang>.md (главная раздела - index.<lang>.md). Формат текста как у статей (lib/articles.ts).
// В шапке файла, кроме title/description/date:
//   label: короткое название для вкладки и плитки
//   hint: строка под названием на плитке
//   stat: число | подпись            (несколько строк - карточки с цифрами)
//   step: название | срок | текст    (несколько строк - путь по шагам)
//   listings: заголовок блока с объектами
import fs from "node:fs";
import path from "node:path";
import type { Listing } from "@/lib/listings";

export const PEREEZD_LANGS = ["ru", "en"] as const;

export const PEREEZD: {
  slug: string;
  group: "vnzh" | "info";
  deal: "buy" | "rent"; // что предлагаем под текстом: продажу или аренду
  pick: (l: Listing) => boolean; // какие объекты показать
  subject: string; // первая строка заявки владельцу в Telegram
}[] = [
  { slug: "vnzh-za-nedvizhimost", group: "vnzh", deal: "buy", pick: (l) => l.deal === "sale" && l.priceNum > 150000, subject: "Заявка: переезд, ВНЖ за недвижимость" },
  { slug: "vnzh-za-investicii", group: "vnzh", deal: "buy", pick: (l) => l.deal === "sale" && l.priceNum > 150000, subject: "Заявка: переезд, ВНЖ за инвестиции" },
  { slug: "vnzh-po-rabote", group: "vnzh", deal: "rent", pick: (l) => l.deal === "rent", subject: "Заявка: переезд, ВНЖ по работе" },
  { slug: "vnzh-dlya-it", group: "vnzh", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, ВНЖ для IT" },
  { slug: "vnzh-dlya-semi", group: "vnzh", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, ВНЖ для семьи" },
  { slug: "vnzh-po-uchebe", group: "vnzh", deal: "rent", pick: (l) => l.deal === "rent", subject: "Заявка: переезд, ВНЖ по учёбе" },
  { slug: "o-batumi", group: "info", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, о Батуми" },
  { slug: "rayony-batumi", group: "info", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, районы Батуми" },
  { slug: "pokupka-kvartiry", group: "info", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, покупка по шагам" },
  { slug: "arenda-zhilya", group: "info", deal: "rent", pick: (l) => l.deal === "rent", subject: "Заявка: переезд, аренда жилья" },
  { slug: "rabota-i-udalenka", group: "info", deal: "rent", pick: (l) => l.deal === "rent", subject: "Заявка: переезд, работа и удалёнка" },
  { slug: "dengi-i-nalogi", group: "info", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд, деньги и налоги" },
  { slug: "s-detmi", group: "info", deal: "buy", pick: (l) => l.deal === "sale", subject: "Заявка: переезд с детьми" },
  { slug: "s-zhivotnymi", group: "info", deal: "rent", pick: (l) => l.deal === "rent", subject: "Заявка: переезд с животными" },
];

export type PereezdText = {
  slug: string;
  title: string;
  description: string;
  date: string;
  label: string;
  hint: string;
  listings: string;
  stats: string[][];
  steps: string[][];
  body: string;
};

export function getPereezd(lang: string, slug: string): PereezdText | undefined {
  if (!PEREEZD_LANGS.includes(lang as (typeof PEREEZD_LANGS)[number])) return undefined;
  if (slug !== "index" && !PEREEZD.some((p) => p.slug === slug)) return undefined;
  const file = path.join(process.cwd(), "content", "pereezd", `${slug}.${lang}.md`);
  if (!fs.existsSync(file)) return undefined;
  const [head, ...rest] = fs.readFileSync(file, "utf8").split("\n---\n");
  const t: PereezdText = { slug, title: "", description: "", date: "", label: "", hint: "", listings: "", stats: [], steps: [], body: rest.join("\n---\n").trim() };
  for (const line of head.split("\n")) {
    const key = line.slice(0, line.indexOf(":")).trim();
    const value = line.slice(line.indexOf(":") + 1).trim();
    if (key === "stat") t.stats.push(value.split("|").map((s) => s.trim()));
    else if (key === "step") t.steps.push(value.split("|").map((s) => s.trim()));
    else if (key === "title" || key === "description" || key === "date" || key === "label" || key === "hint" || key === "listings") t[key] = value;
  }
  return t;
}

// Страницы раздела, у которых есть текст на этом языке
export function pereezdPages(lang: string): PereezdText[] {
  return PEREEZD.map((p) => getPereezd(lang, p.slug)).filter((t): t is PereezdText => !!t);
}
