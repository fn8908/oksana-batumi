import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleList, { ARTICLES_T } from "@/components/ArticleList";
import { ARTICLE_LANGS, getArticles } from "@/lib/articles";
import { isSectionLang } from "@/lib/sections";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return ARTICLE_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isSectionLang(lang)) return {};
  return {
    title: ARTICLES_T[lang].title,
    description: ARTICLES_T[lang].intro,
    alternates: {
      canonical: `/${lang}/stati`,
      languages: Object.fromEntries(ARTICLE_LANGS.filter((l) => getArticles(l).length).map((l) => [l, `/${l}/stati`])),
    },
  };
}

export default async function ArticlesPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isSectionLang(lang) || !getArticles(lang).length) notFound();
  return <ArticleList lang={lang} />;
}
