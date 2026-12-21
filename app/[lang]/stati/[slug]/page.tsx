import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import Footer from "@/components/Footer";
import { Crumbs, JsonLd } from "@/components/SectionParts";
import { ARTICLE_LANGS, faqJsonLd, getArticle, getArticles } from "@/lib/articles";
import { TG_CHANNEL_URL, TG_URL, WA_URL } from "@/lib/contacts";
import { CATEGORIES, SECTION_T } from "@/lib/sections";

type Params = Promise<{ lang: string; slug: string }>;

// Статьи есть на русском, английском и грузинском, остальные языки отдают 404
export function generateStaticParams() {
  return ARTICLE_LANGS.flatMap((lang) => getArticles(lang).map((a) => ({ lang, slug: a.slug })));
}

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
    openGraph: { title: a.title, description: a.description, type: "article", ...(a.image ? { images: [a.image] } : {}) },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const a = getArticle(lang, slug);
  if (!a) notFound();
  const t = SECTION_T[a.lang];
  const category = CATEGORIES.find((c) => c.slug === a.category);
  // сначала статьи той же рубрики
  const others = getArticles(lang)
    .filter((x) => x.slug !== slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 6);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: a.lang,
    mainEntityOfPage: `https://batumi-realty.org/${lang}/stati/${slug}`,
    author: { "@type": "Organization", name: "Batumi Realty", url: "https://batumi-realty.org" },
    publisher: { "@type": "Organization", name: "Batumi Realty" },
    ...(a.image ? { image: `https://batumi-realty.org${a.image}` } : {}),
  };

  return (
    <>
      <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
        <JsonLd data={jsonLd} />
        <JsonLd data={faqJsonLd(a.body)} />
        <article className="max-w-3xl mx-auto">
          <Crumbs
            lang={lang}
            items={[
              { name: t.articles, href: `/${lang}/stati` },
              ...(category ? [{ name: category.label[a.lang], href: `/${lang}/stati/rubrika/${category.slug}` }] : []),
            ]}
          />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-3 leading-tight" style={{ color: "#F5F0E8" }}>
            {a.title}
          </h1>
          <p className="text-sm mb-8" style={{ color: "rgba(245,240,232,0.5)" }}>
            {t.updated} {a.date.split("-").reverse().join(".")} · {t.author}
          </p>
          {a.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={a.image} alt={a.title} width={1080} height={1350} className="w-full max-w-md mx-auto rounded-2xl mb-8" />
          )}
          <ArticleBody body={a.body} />

          <div className="mt-12 p-6 rounded-2xl" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.3)" }}>
            <h2 className="font-cormorant font-semibold text-2xl mb-2" style={{ color: "#F5F0E8" }}>
              {t.articleCta}
            </h2>
            <p className="text-sm mb-5" style={{ color: "rgba(245,240,232,0.72)" }}>
              {t.articleCtaText}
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
                {t.otherArticles}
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
      <Footer />
    </>
  );
}
