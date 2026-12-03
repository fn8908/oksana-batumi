import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import SelectionForm from "@/components/SelectionForm";
import FloatingCTA from "@/components/FloatingCTA";
import { type Complex, complexes } from "@/lib/complexes";
import { listings } from "@/lib/listings";

type Params = Promise<{ lang: string; slug: string }>;

// Английская и русская версии: остальные языки отдают 404
const ZHK_LANGS = ["en", "ru"] as const;
type ZhkLang = (typeof ZHK_LANGS)[number];

export function generateStaticParams() {
  return ZHK_LANGS.flatMap((lang) => complexes.map((c) => ({ lang, slug: c.slug })));
}

function find(lang: string, slug: string) {
  return lang === "en" || lang === "ru" ? complexes.find((c) => c.slug === slug) : undefined;
}

const T: Record<ZhkLang, {
  title: (name: string) => string;
  metaTitle: (name: string) => string;
  about: (c: Complex) => string;
  metaTail: string;
  pick: (name: string) => string;
  longTerm: string;
  listings: string;
}> = {
  en: {
    title: (name) => `Apartments for sale and long-term rent in ${name}`,
    metaTitle: (name) => `Apartments for sale and long-term rent in ${name}, Batumi`,
    about: (c) => c.about,
    metaTail: "Tell us your budget and we will send you options. Long-term rentals only, from 6 months.",
    pick: (name) =>
      `Tell us your budget and whether you want to buy or rent - we will check what is available in ${name} and nearby buildings and send you options with prices and videos.`,
    longTerm: "Long-term only, from 6 months - no daily rentals",
    listings: "Our current listings in Batumi",
  },
  ru: {
    title: (name) => `Квартиры в ЖК ${name}, Батуми: продажа и аренда`,
    metaTitle: (name) => `Квартиры в ЖК ${name}, Батуми: продажа и аренда`,
    about: (c) => c.aboutRu,
    metaTail: "Напишите бюджет - пришлём варианты. Аренда только долгосрочная, от 6 месяцев.",
    pick: (name) =>
      `Напишите бюджет и что вам нужно - купить или снять. Проверим, что сейчас есть в ${name} и соседних домах, и пришлём варианты с ценами и видео.`,
    longTerm: "Аренда только на долгий срок, от 6 месяцев - посуточно не сдаём",
    listings: "Наши объекты в Батуми сейчас",
  },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = find(lang, slug);
  if (!c) return {};
  const t = T[lang as ZhkLang];
  return {
    title: t.metaTitle(c.name),
    description: `${t.about(c)} ${t.metaTail}`,
    alternates: {
      canonical: `/${lang}/zhk/${c.slug}`,
      languages: { en: `/en/zhk/${c.slug}`, ru: `/ru/zhk/${c.slug}` },
    },
  };
}

export default async function ComplexPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const c = find(lang, slug);
  if (!c) notFound();
  const l = lang as ZhkLang;
  const t = T[l];

  const muted = { color: "rgba(245,240,232,0.72)" };

  return (
    <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
      <div className="max-w-5xl mx-auto px-4 pt-10">
        <Link href={`/${l}`} className="text-sm" style={{ color: "#C9A96E" }}>
          ← Batumi Realty
        </Link>
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mt-6 mb-4" style={{ color: "#F5F0E8" }}>
          {t.title(c.name)}
        </h1>
        <p className="text-base mb-4 max-w-3xl leading-relaxed" style={muted}>
          {t.about(c)}
        </p>
        <p className="text-base mb-6 max-w-3xl leading-relaxed" style={muted}>
          {t.pick(c.name)}
        </p>
        <p
          className="inline-block text-sm font-semibold px-4 py-2 rounded-full"
          style={{ background: "rgba(201,169,110,0.12)", color: "#C9A96E", border: "1px solid rgba(201,169,110,0.35)" }}
        >
          {t.longTerm}
        </p>
      </div>

      {/* subject уходит владельцу в Telegram - по-русски, с названием комплекса */}
      <SelectionForm subject={`Заявка на подборку, ЖК ${c.name}`} />

      <div className="max-w-5xl mx-auto px-4 pb-28 sm:pb-16">
        <h2 className="font-cormorant font-semibold text-3xl mb-6" style={{ color: "#F5F0E8" }}>
          {t.listings}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {listings.map((x) => (
            <ListingCard key={x.slug} l={x} lang={l} />
          ))}
        </div>
      </div>
      <FloatingCTA />
    </main>
  );
}
