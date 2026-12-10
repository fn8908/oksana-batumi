import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import type { Listing } from "@/lib/listings";
import type { Lang } from "@/lib/i18n";
import type { PereezdText } from "@/lib/pereezd";
import { tgWithText, waWithText } from "@/lib/contacts";

// Общие блоки раздела "Переезд в Грузию"
const gold = "#C9A96E";
const cream = "#F5F0E8";
const muted = "rgba(245,240,232,0.72)";

export const PEREEZD_T = {
  ru: {
    section: "Переезд в Грузию",
    overview: "Обзор",
    updated: "Обновлено",
    path: "Путь по шагам",
    consultTitle: "Остались вопросы? Проконсультируем",
    consultText: "У нас есть специалист по ВНЖ и оформлению сделок. Напишите - разберём вашу ситуацию и подберём жильё под неё.",
    consultMsg: "Здравствуйте! Нужна консультация по переезду в Грузию. Страница: ",
    allSale: "Все объекты на продажу",
    allRent: "Все объекты в аренду",
  },
  en: {
    section: "Moving to Georgia",
    overview: "Overview",
    updated: "Updated",
    path: "Step by step",
    consultTitle: "Still have questions? We can advise",
    consultText: "We have a specialist in residence permits and property deals. Message us - we will look at your situation and find a home that fits it.",
    consultMsg: "Hello! I need advice on moving to Georgia. Page: ",
    allSale: "All properties for sale",
    allRent: "All properties for rent",
  },
};
export const pereezdT = (lang: string) => (lang === "en" ? PEREEZD_T.en : PEREEZD_T.ru);

// Вкладки раздела; на телефоне прокручиваются вбок
export function PereezdTabs({ lang, pages, active }: { lang: string; pages: PereezdText[]; active: string }) {
  const t = pereezdT(lang);
  const tab = (slug: string, label: string) => (
    <Link
      key={slug}
      href={slug === "index" ? `/${lang}/pereezd` : `/${lang}/pereezd/${slug}`}
      className="shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap"
      style={
        slug === active
          ? { background: gold, color: "#0F1C2E", border: `1px solid ${gold}` }
          : { color: gold, border: "1px solid rgba(201,169,110,0.4)" }
      }
    >
      {label}
    </Link>
  );
  return (
    <nav className="max-w-5xl mx-auto px-4 pt-6">
      <div className="flex items-center gap-2 text-sm mb-4" style={{ color: muted }}>
        <Link href={`/${lang}`} style={{ color: gold }}>
          Batumi Realty
        </Link>
        <span>/</span>
        <span>{t.section}</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tab("index", t.overview)}
        {pages.map((p) => tab(p.slug, p.label))}
      </div>
    </nav>
  );
}

// Карточки с главными цифрами
export function PereezdStats({ stats }: { stats: string[][] }) {
  if (!stats.length) return null;
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
      {stats.map(([value, caption]) => (
        <div key={caption} className="rounded-2xl p-4" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }}>
          <div className="font-cormorant font-bold text-2xl lg:text-3xl leading-tight" style={{ color: gold }}>
            {value}
          </div>
          <div className="text-xs mt-1" style={{ color: muted }}>
            {caption}
          </div>
        </div>
      ))}
    </div>
  );
}

// Путь по шагам: ВНЖ -> постоянный ВНЖ -> гражданство
export function PereezdSteps({ steps, lang }: { steps: string[][]; lang: string }) {
  if (!steps.length) return null;
  return (
    <div className="mb-10">
      <h2 className="font-cormorant font-semibold text-3xl mb-4" style={{ color: cream }}>
        {pereezdT(lang).path}
      </h2>
      <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map(([title, term, text], i) => (
          <li key={title} className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.13)" }}>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: gold, color: "#0F1C2E" }}>
                {i + 1}
              </span>
              <span className="font-cormorant font-semibold text-xl" style={{ color: cream }}>
                {title}
              </span>
            </div>
            <div className="text-sm font-semibold mb-2" style={{ color: "#4ECDC4" }}>
              {term}
            </div>
            <p className="text-sm" style={{ color: muted }}>
              {text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Блок консультации: сообщение уходит с названием страницы
export function PereezdConsult({ page, lang }: { page: string; lang: string }) {
  const t = pereezdT(lang);
  return (
    <div className="mt-12 p-6 rounded-2xl" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.3)" }}>
      <h2 className="font-cormorant font-semibold text-2xl mb-2" style={{ color: cream }}>
        {t.consultTitle}
      </h2>
      <p className="text-sm mb-5" style={{ color: muted }}>
        {t.consultText}
      </p>
      <div className="flex flex-wrap gap-3">
        <a href={tgWithText(t.consultMsg + page)} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#26A5E4", color: "#fff" }}>
          Telegram
        </a>
        <a href={waWithText(t.consultMsg + page)} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#25D366", color: "#fff" }}>
          WhatsApp
        </a>
      </div>
    </div>
  );
}

// Наши объекты под текстом + ссылка на весь каталог
export function PereezdListings({ lang, title, items, deal }: { lang: Lang; title: string; items: Listing[]; deal: "buy" | "rent" }) {
  const t = pereezdT(lang);
  return (
    <div className="max-w-5xl mx-auto px-4 pt-14">
      <h2 className="font-cormorant font-semibold text-3xl mb-6" style={{ color: cream }}>
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((l) => (
          <ListingCard key={l.slug} l={l} lang={lang} />
        ))}
      </div>
      <div className="mt-8 text-center">
        <Link href={`/${lang}/${deal === "rent" ? "arenda" : "prodazha"}`} className="inline-block px-6 py-3 rounded-full text-sm font-semibold" style={{ background: gold, color: "#0F1C2E" }}>
          {deal === "rent" ? t.allRent : t.allSale} →
        </Link>
      </div>
    </div>
  );
}
