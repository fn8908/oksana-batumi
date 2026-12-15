import Link from "next/link";
import { tgWithText, waWithText } from "@/lib/contacts";

// Общие блоки разделов "Услуги", "Статьи", "О компании" и других страниц-справок
const SITE = "https://batumi-realty.org";
const gold = "#C9A96E";
const cream = "#F5F0E8";
const muted = "rgba(245,240,232,0.72)";

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Хлебные крошки с разметкой; последний пункт - текущая страница (без ссылки)
export function Crumbs({ lang, items }: { lang: string; items: { name: string; href?: string }[] }) {
  const all = [{ name: "Batumi Realty", href: `/${lang}` }, ...items];
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm mb-6" style={{ color: muted }}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: SITE + c.href } : {}) })),
        }}
      />
      {all.map((c, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span>/</span>}
          {c.href ? (
            <Link href={c.href} style={{ color: gold }}>
              {c.name}
            </Link>
          ) : (
            <span>{c.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// Блок "напишите нам": сообщение уходит с названием страницы
export function AskBlock({ title, text, msg }: { title: string; text: string; msg: string }) {
  return (
    <div className="mt-12 p-6 rounded-2xl" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.3)" }}>
      <h2 className="font-cormorant font-semibold text-2xl mb-2" style={{ color: cream }}>
        {title}
      </h2>
      <p className="text-sm mb-5" style={{ color: muted }}>
        {text}
      </p>
      <div className="flex flex-wrap gap-3">
        <a href={tgWithText(msg)} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#26A5E4", color: "#fff" }}>
          Telegram
        </a>
        <a href={waWithText(msg)} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#25D366", color: "#fff" }}>
          WhatsApp
        </a>
      </div>
    </div>
  );
}

// Плитка-ссылка: услуга, рубрика, страница
export function Tile({ href, title, text, more }: { href: string; title: string; text?: string; more?: string }) {
  return (
    <Link href={href} className="block p-5 rounded-2xl transition-all hover:scale-[1.02]" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,169,110,0.3)" }}>
      <span className="block font-cormorant font-semibold text-2xl mb-1" style={{ color: cream }}>
        {title}
      </span>
      {text && (
        <span className="block text-sm" style={{ color: muted }}>
          {text}
        </span>
      )}
      <span className="block text-sm mt-3" style={{ color: gold }}>
        {more ? `${more} →` : "→"}
      </span>
    </Link>
  );
}
