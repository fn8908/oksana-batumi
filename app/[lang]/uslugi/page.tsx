import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import SelectionForm from "@/components/SelectionForm";
import { AskBlock, Crumbs, JsonLd, Tile } from "@/components/SectionParts";
import { faqJsonLd } from "@/lib/articles";
import { getPage, lead } from "@/lib/md";
import { SECTION_LANGS, SECTION_T, USLUGI, isSectionLang } from "@/lib/sections";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return SECTION_LANGS.filter((lang) => getPage("uslugi", lang, "index")).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const p = getPage("uslugi", lang, "index");
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: `/${lang}/uslugi`,
      languages: Object.fromEntries(SECTION_LANGS.filter((l) => getPage("uslugi", l, "index")).map((l) => [l, `/${l}/uslugi`])),
    },
    openGraph: { title: p.title, description: p.description },
  };
}

// Каталог услуг: плитки + общий текст с вопросами (content/uslugi/index.<lang>.md)
export default async function ServicesPage({ params }: { params: Params }) {
  const { lang } = await params;
  const p = getPage("uslugi", lang, "index");
  if (!p || !isSectionLang(lang)) notFound();
  const t = SECTION_T[lang];
  const pages = USLUGI.map((u) => ({ u, page: getPage("uslugi", lang, u.slug) })).filter((x) => x.page);

  return (
    <>
      <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
        <JsonLd data={faqJsonLd(p.body)} />
        <div className="max-w-5xl mx-auto px-4 pt-10">
          <Crumbs lang={lang} items={[{ name: t.uslugi }]} />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-8 leading-tight" style={{ color: "#F5F0E8" }}>
            {p.h1}
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {pages.map(({ u, page }) => (
              <Tile key={u.slug} href={`/${lang}/uslugi/${u.slug}`} title={u.label[lang]} text={lead(page!)} more={t.more} />
            ))}
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4">
          <ArticleBody body={p.body} />
          <AskBlock title={t.ask} text={t.askText} msg={t.askMsg + t.uslugi} />
        </div>
        {/* subject уходит владельцу в Telegram - всегда по-русски */}
        <SelectionForm initialDeal="buy" subject={`${t.subject} (страница "Услуги")`} />
        <FloatingCTA />
      </main>
      <Footer />
    </>
  );
}
