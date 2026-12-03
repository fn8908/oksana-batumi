import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import { ARTICLE_LANGS, getArticle, getArticles } from "@/lib/articles";
import { TG_CHANNEL_URL, TG_URL, WA_URL } from "@/lib/contacts";

type Params = Promise<{ lang: string; slug: string }>;

// Статьи есть на русском и английском, остальные языки отдают 404
export function generateStaticParams() {
  return ARTICLE_LANGS.flatMap((lang) => getArticles(lang).map((a) => ({ lang, slug: a.slug })));
}

const T = {
  ru: { back: "← Все статьи", cta: "Нужна помощь с покупкой или арендой в Батуми?", ctaText: "Напишите нам - подберём варианты под ваш бюджет, проверим документы и проведём сделку.", channel: "Все объекты - в Telegram-канале", other: "Другие статьи" },
  en: { back: "← All guides", cta: "Need help buying or renting in Batumi?", ctaText: "Message us - we will find options for your budget, check the documents and handle the deal.", channel: "All listings in our Telegram channel", other: "More guides" },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = getArticle(lang, slug);
  if (!a) return {};
  const languages = Object.fromEntries(
    ARTICLE_LANGS.filter((l) => getArticle(l, slug)).map((l) => [l, `/${l}/stati/${slug}`])
  );
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/${lang}/stati/${slug}`, languages },
    openGraph: { title: a.title, description: a.description, type: "article" },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const a = getArticle(lang, slug);
  if (!a) notFound();
  const t = T[a.lang];
  const others = getArticles(lang).filter((x) => x.slug !== slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    inLanguage: a.lang,
    author: { "@type": "Organization", name: "Batumi Realty", url: "https://batumi-realty.org" },
    publisher: { "@type": "Organization", name: "Batumi Realty" },
  };

  return (
    <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto">
        <Link href={`/${lang}/stati`} className="text-sm" style={{ color: "#C9A96E" }}>
          {t.back}
        </Link>
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mt-6 mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
          {a.title}
        </h1>
        <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
          Batumi Realty · {a.date.split("-").reverse().join(".")}
        </p>
        <ArticleBody body={a.body} />

        <div className="mt-12 p-6 rounded-2xl" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.3)" }}>
          <h2 className="font-cormorant font-semibold text-2xl mb-2" style={{ color: "#F5F0E8" }}>
            {t.cta}
          </h2>
          <p className="text-sm mb-5" style={{ color: "rgba(245,240,232,0.72)" }}>
            {t.ctaText}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#229ED9", color: "#fff" }}>
              Telegram
            </a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ background: "#25D366", color: "#fff" }}>
              WhatsApp
            </a>
            <a href={TG_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ border: "1px solid #C9A96E", color: "#C9A96E" }}>
              {t.channel}
            </a>
          </div>
        </div>

        {others.length > 0 && (
          <div className="mt-10">
            <h2 className="font-cormorant font-semibold text-2xl mb-3" style={{ color: "#F5F0E8" }}>
              {t.other}
            </h2>
            <ul className="space-y-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${lang}/stati/${o.slug}`} className="underline text-sm" style={{ color: "#C9A96E" }}>
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </main>
  );
}
