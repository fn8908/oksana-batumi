import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import Calculator from "@/components/Calculator";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import SelectionForm from "@/components/SelectionForm";
import { PereezdStats } from "@/components/PereezdParts";
import { AskBlock, Crumbs, JsonLd, Tile } from "@/components/SectionParts";
import { faqJsonLd } from "@/lib/articles";
import { listings } from "@/lib/listings";
import { getPage } from "@/lib/md";
import { SECTION_LANGS, SECTION_T, USLUGI, isSectionLang } from "@/lib/sections";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return SECTION_LANGS.flatMap((lang) => USLUGI.filter((u) => getPage("uslugi", lang, u.slug)).map((u) => ({ lang, slug: u.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = USLUGI.some((u) => u.slug === slug) ? getPage("uslugi", lang, slug) : undefined;
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: `/${lang}/uslugi/${slug}`,
      languages: Object.fromEntries(SECTION_LANGS.filter((l) => getPage("uslugi", l, slug)).map((l) => [l, `/${l}/uslugi/${slug}`])),
    },
    openGraph: { title: p.title, description: p.description },
  };
}

// Три объекта на продажу под текстом - те же, что в "Лучших предложениях" на главной
const BEST = ["villa-gonio-2", "inasaridze-7-80", "black-sea-line-40"];

export default async function ServicePage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const u = USLUGI.find((x) => x.slug === slug);
  const p = u ? getPage("uslugi", lang, slug) : undefined;
  if (!u || !p || !isSectionLang(lang)) notFound();
  const t = SECTION_T[lang];
  const [lead, ...rest] = p.body.split(/\n\s*\n/);
  const items = listings.filter((l) => BEST.includes(l.slug));
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.h1,
    description: p.description,
    url: `https://batumi-realty.org/${lang}/uslugi/${slug}`,
    areaServed: { "@type": "City", name: "Batumi" },
    provider: { "@type": "RealEstateAgent", name: "Batumi Realty", url: "https://batumi-realty.org", telephone: "+995511536504" },
  };

  return (
    <>
      <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
        <JsonLd data={service} />
        <JsonLd data={faqJsonLd(p.body)} />
        <article className="max-w-3xl mx-auto px-4 pt-10">
          <Crumbs lang={lang} items={[{ name: t.uslugi, href: `/${lang}/uslugi` }, { name: u.label[lang] }]} />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
            {p.h1}
          </h1>
          <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
            {t.updated} {p.date.split("-").reverse().join(".")}
          </p>
          {/* первый абзац - прямой ответ, он идёт сразу под заголовком */}
          <div className="mb-8">
            <ArticleBody body={lead} />
          </div>
          <PereezdStats stats={p.stats} />
          {p.steps.length > 0 && (
            <div className="mb-10">
              <h2 className="font-cormorant font-semibold text-3xl mb-4" style={{ color: "#F5F0E8" }}>
                {t.steps}
              </h2>
              <ol className="space-y-3">
                {p.steps.map(([title, text], i) => (
                  <li key={title} className="flex gap-4 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.13)" }}>
                    <span className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#C9A96E", color: "#0F1C2E" }}>
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-cormorant font-semibold text-xl" style={{ color: "#F5F0E8" }}>
                        {title}
                      </span>
                      <span className="block text-sm" style={{ color: "rgba(245,240,232,0.72)" }}>
                        {text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {u.calc && <Calculator kind={u.calc} lang={lang} />}
          <ArticleBody body={rest.join("\n\n")} />
          <AskBlock title={t.ask} text={t.askText} msg={t.askMsg + u.label[lang]} />

          <h2 className="font-cormorant font-semibold text-3xl mt-12 mb-4" style={{ color: "#F5F0E8" }}>
            {t.otherServices}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {USLUGI.filter((x) => x.slug !== slug && getPage("uslugi", lang, x.slug)).map((x) => (
              <Tile key={x.slug} href={`/${lang}/uslugi/${x.slug}`} title={x.label[lang]} more={t.more} />
            ))}
          </div>
        </article>

        <div className="max-w-5xl mx-auto px-4 pt-14">
          <h2 className="font-cormorant font-semibold text-3xl mb-6" style={{ color: "#F5F0E8" }}>
            {t.listings}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((l) => (
              <ListingCard key={l.slug} l={l} lang={lang} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href={`/${lang}/prodazha`} className="inline-block px-6 py-3 rounded-full text-sm font-semibold" style={{ background: "#C9A96E", color: "#0F1C2E" }}>
              {t.allSale} →
            </Link>
          </div>
        </div>
        {/* subject уходит владельцу в Telegram - всегда по-русски */}
        <SelectionForm initialDeal="buy" subject={`${t.subject} "${u.label.ru}"`} />
        <FloatingCTA />
      </main>
      <Footer />
    </>
  );
}
