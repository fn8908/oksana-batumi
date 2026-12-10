import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import SelectionForm from "@/components/SelectionForm";
import FloatingCTA from "@/components/FloatingCTA";
import { pereezdT, PereezdConsult, PereezdListings, PereezdStats, PereezdTabs } from "@/components/PereezdParts";
import { listings } from "@/lib/listings";
import type { Lang } from "@/lib/i18n";
import { PEREEZD, PEREEZD_LANGS, getPereezd, pereezdPages } from "@/lib/pereezd";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return PEREEZD_LANGS.map((lang) => ({ lang }));
}

const GROUPS = {
  ru: { vnzh: "Основания для ВНЖ", info: "Полезное о стране и городе", best: "Лучшие предложения", sale: "Квартиры и виллы на продажу", rent: "Долгосрочная аренда" },
  en: { vnzh: "Routes to a residence permit", info: "Useful facts about the country and the city", best: "Best offers", sale: "Apartments and villas for sale", rent: "Long-term rentals" },
};
// Те же три объекта, что в "Лучших предложениях" на главной
const BEST = ["villa-gonio-2", "inasaridze-7-80", "black-sea-line-40"];

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const a = getPereezd(lang, "index");
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: {
      canonical: `/${lang}/pereezd`,
      languages: Object.fromEntries(PEREEZD_LANGS.filter((l) => getPereezd(l, "index")).map((l) => [l, `/${l}/pereezd`])),
    },
    openGraph: { title: a.title, description: a.description },
  };
}

export default async function PereezdHub({ params }: { params: Params }) {
  const { lang } = await params;
  const a = getPereezd(lang, "index");
  if (!a) notFound();
  const pages = pereezdPages(lang);
  const g = lang === "en" ? GROUPS.en : GROUPS.ru;
  const group = (name: "vnzh" | "info") => pages.filter((t) => PEREEZD.find((p) => p.slug === t.slug)!.group === name);
  const tiles = (name: "vnzh" | "info") => (
    <div className="mb-10">
      <h2 className="font-cormorant font-semibold text-3xl mb-4" style={{ color: "#F5F0E8" }}>
        {g[name]}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {group(name).map((t) => (
          <Link
            key={t.slug}
            href={`/${lang}/pereezd/${t.slug}`}
            className="block p-5 rounded-2xl transition-all hover:scale-[1.02]"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(201,169,110,0.3)" }}
          >
            <span className="block font-cormorant font-semibold text-2xl mb-1" style={{ color: "#F5F0E8" }}>
              {t.label}
            </span>
            <span className="block text-sm" style={{ color: "rgba(245,240,232,0.72)" }}>
              {t.hint}
            </span>
            <span className="block text-sm mt-3" style={{ color: "#C9A96E" }}>
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
  const button = (href: string, text: string) => (
    <Link href={href} className="px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "#C9A96E", color: "#0F1C2E" }}>
      {text}
    </Link>
  );

  return (
    <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
      <PereezdTabs lang={lang} pages={pages} active="index" />
      <div className="max-w-5xl mx-auto px-4 pt-8">
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
          {a.title}
        </h1>
        <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
          {pereezdT(lang).updated} {a.date.split("-").reverse().join(".")}
        </p>
        <PereezdStats stats={a.stats} />
        {tiles("vnzh")}
        {tiles("info")}
        <div className="flex flex-wrap gap-3 mb-12">
          {button(`/${lang}/prodazha`, g.sale)}
          {button(`/${lang}/arenda`, g.rent)}
        </div>
        <div className="max-w-3xl">
          <ArticleBody body={a.body} />
          <PereezdConsult page={pereezdT(lang).section} lang={lang} />
        </div>
      </div>
      <PereezdListings lang={lang as Lang} title={g.best} items={listings.filter((l) => BEST.includes(l.slug))} deal="buy" />
      <SelectionForm subject="Заявка: раздел Переезд в Грузию" />
      <FloatingCTA />
    </main>
  );
}
