import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ArticleBody from "@/components/ArticleBody";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import { PereezdStats } from "@/components/PereezdParts";
import { AskBlock, Crumbs, JsonLd } from "@/components/SectionParts";
import { faqJsonLd } from "@/lib/articles";
import { getPage } from "@/lib/md";
import { INFO, SECTION_LANGS, SECTION_T, isSectionLang } from "@/lib/sections";

// Страницы-справки "О компании", "Отзывы", "Контакты": текст из content/info/<slug>.<lang>.md
export const infoParams = (slug: string) => () => SECTION_LANGS.filter((lang) => getPage("info", lang, slug)).map((lang) => ({ lang }));

export function infoMetadata(lang: string, slug: string): Metadata {
  const p = getPage("info", lang, slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: {
      canonical: `/${lang}/${slug}`,
      languages: Object.fromEntries(SECTION_LANGS.filter((l) => getPage("info", l, slug)).map((l) => [l, `/${l}/${slug}`])),
    },
    openGraph: { title: p.title, description: p.description },
  };
}

export default function InfoPage({ lang, slug, jsonLd, children }: { lang: string; slug: string; jsonLd?: object; children?: ReactNode }) {
  const p = getPage("info", lang, slug);
  const info = INFO.find((i) => i.slug === slug);
  if (!p || !info || !isSectionLang(lang)) notFound();
  const t = SECTION_T[lang];

  return (
    <>
      <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
        <JsonLd data={jsonLd ?? null} />
        <JsonLd data={faqJsonLd(p.body)} />
        <article className="max-w-3xl mx-auto">
          <Crumbs lang={lang} items={[{ name: info.label[lang] }]} />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
            {p.h1}
          </h1>
          <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
            {t.updated} {p.date.split("-").reverse().join(".")}
          </p>
          <PereezdStats stats={p.stats} />
          <ArticleBody body={p.body} />
          {children}
          <AskBlock title={t.ask} text={t.askText} msg={t.askMsg + info.label[lang]} />
        </article>
        <FloatingCTA />
      </main>
      <Footer />
    </>
  );
}
