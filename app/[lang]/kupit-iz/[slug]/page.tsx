import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import ListingCard from "@/components/ListingCard";
import SelectionForm from "@/components/SelectionForm";
import FloatingCTA from "@/components/FloatingCTA";
import { listings } from "@/lib/listings";
import type { Lang } from "@/lib/i18n";
import { KUPIT_IZ, getKupitIz } from "@/lib/kupitIz";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return KUPIT_IZ.flatMap((p) => p.langs.filter((lang) => getKupitIz(lang, p.slug)).map((lang) => ({ lang, slug: p.slug })));
}

const T: Record<string, string> = {
  ru: "Квартиры и виллы на продажу",
  en: "Apartments and villas for sale",
  he: "דירות ווילות למכירה",
  uk: "Квартири та вілли на продаж",
  lv: "Dzīvokļi un villas pārdošanā",
  et: "Müügis korterid ja villad",
  lt: "Parduodami butai ir vilos",
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = getKupitIz(lang, slug);
  if (!a) return {};
  const p = KUPIT_IZ.find((x) => x.slug === slug)!;
  return {
    title: a.title,
    description: a.description,
    alternates: {
      canonical: `/${lang}/kupit-iz/${slug}`,
      languages: Object.fromEntries(p.langs.filter((l) => getKupitIz(l, slug)).map((l) => [l, `/${l}/kupit-iz/${slug}`])),
    },
    openGraph: { title: a.title, description: a.description },
  };
}

export default async function KupitIzPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const a = getKupitIz(lang, slug);
  if (!a) notFound();
  const p = KUPIT_IZ.find((x) => x.slug === slug)!;
  const sale = listings.filter((l) => l.deal === "sale").sort((x, y) => x.priceNum - y.priceNum);

  return (
    <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
      <article className="max-w-3xl mx-auto px-4 pt-10">
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-6 leading-tight" style={{ color: "#F5F0E8" }}>
          {a.title}
        </h1>
        <ArticleBody body={a.body} />
      </article>

      <div className="max-w-5xl mx-auto px-4 pt-12">
        <h2 className="font-cormorant font-semibold text-3xl mb-6" style={{ color: "#F5F0E8" }}>
          {T[lang]}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sale.map((l) => (
            <ListingCard key={l.slug} l={l} lang={lang as Lang} />
          ))}
        </div>
      </div>

      {/* subject уходит владельцу в Telegram - по-русски */}
      <SelectionForm subject={p.subject} />
      <FloatingCTA />
    </main>
  );
}
