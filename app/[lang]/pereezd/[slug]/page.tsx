import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import SelectionForm from "@/components/SelectionForm";
import FloatingCTA from "@/components/FloatingCTA";
import { PEREEZD_T, PereezdConsult, PereezdListings, PereezdStats, PereezdSteps, PereezdTabs } from "@/components/PereezdParts";
import { listings } from "@/lib/listings";
import type { Lang } from "@/lib/i18n";
import { PEREEZD, getPereezd, pereezdPages } from "@/lib/pereezd";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return PEREEZD.filter((p) => getPereezd("ru", p.slug)).map((p) => ({ lang: "ru", slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = slug === "index" ? undefined : getPereezd(lang, slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/${lang}/pereezd/${slug}` },
    openGraph: { title: a.title, description: a.description, type: "article" },
  };
}

export default async function PereezdPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const a = slug === "index" ? undefined : getPereezd(lang, slug);
  if (!a) notFound();
  const p = PEREEZD.find((x) => x.slug === slug)!;
  const items = listings.filter(p.pick).sort((x, y) => y.priceNum - x.priceNum).slice(0, 6);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    dateModified: a.date,
    inLanguage: lang,
    author: { "@type": "Organization", name: "Batumi Realty", url: "https://batumi-realty.org" },
    publisher: { "@type": "Organization", name: "Batumi Realty" },
  };

  return (
    <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PereezdTabs lang={lang} pages={pereezdPages(lang)} active={slug} />
      <article className="max-w-3xl mx-auto px-4 pt-8">
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
          {a.title}
        </h1>
        <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
          {PEREEZD_T.ru.updated} {a.date.split("-").reverse().join(".")}
        </p>
        <PereezdStats stats={a.stats} />
        <PereezdSteps steps={a.steps} />
        <ArticleBody body={a.body} />
        <PereezdConsult page={a.label} />
      </article>
      <PereezdListings lang={lang as Lang} title={a.listings} items={items} deal={p.deal} />
      {/* subject уходит владельцу в Telegram */}
      <SelectionForm initialDeal={p.deal} subject={p.subject} />
      <FloatingCTA />
    </main>
  );
}
