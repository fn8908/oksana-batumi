import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleList, { ARTICLES_T } from "@/components/ArticleList";
import { ARTICLE_LANGS, getArticles } from "@/lib/articles";
import { CATEGORIES, isSectionLang } from "@/lib/sections";

type Params = Promise<{ lang: string; cat: string }>;

const has = (lang: string, cat: string) => getArticles(lang).some((a) => a.category === cat);

// Рубрика публикуется, только если в ней есть статьи на этом языке
export function generateStaticParams() {
  return ARTICLE_LANGS.flatMap((lang) => CATEGORIES.filter((c) => has(lang, c.slug)).map((c) => ({ lang, cat: c.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, cat } = await params;
  const c = CATEGORIES.find((x) => x.slug === cat);
  if (!isSectionLang(lang) || !c) return {};
  return {
    title: `${c.label[lang]} - ${ARTICLES_T[lang].title.toLowerCase()}`,
    description: ARTICLES_T[lang].intro,
    alternates: {
      canonical: `/${lang}/stati/rubrika/${cat}`,
      languages: Object.fromEntries(ARTICLE_LANGS.filter((l) => has(l, cat)).map((l) => [l, `/${l}/stati/rubrika/${cat}`])),
    },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { lang, cat } = await params;
  if (!isSectionLang(lang) || !has(lang, cat)) notFound();
  return <ArticleList lang={lang} cat={cat} />;
}
