import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLE_LANGS, getArticles } from "@/lib/articles";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return ARTICLE_LANGS.map((lang) => ({ lang }));
}

const T = {
  ru: { title: "Статьи о недвижимости в Батуми", intro: "Как купить квартиру в Батуми, оформить ВНЖ, какие налоги платить и какой район выбрать - простыми словами, по действующим правилам." },
  en: { title: "Batumi real estate guides", intro: "How to buy an apartment in Batumi, get a residence permit, what taxes to pay and which district to choose - in plain words, based on current rules." },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "ru" && lang !== "en") return {};
  return {
    title: T[lang].title,
    description: T[lang].intro,
    alternates: { canonical: `/${lang}/stati`, languages: { ru: "/ru/stati", en: "/en/stati" } },
  };
}

export default async function ArticlesPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (lang !== "ru" && lang !== "en") notFound();
  const list = getArticles(lang);

  return (
    <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
      <div className="max-w-3xl mx-auto">
        <Link href={`/${lang}`} className="text-sm" style={{ color: "#C9A96E" }}>
          ← Batumi Realty
        </Link>
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mt-6 mb-4" style={{ color: "#F5F0E8" }}>
          {T[lang].title}
        </h1>
        <p className="text-base mb-10" style={{ color: "rgba(245,240,232,0.72)" }}>
          {T[lang].intro}
        </p>
        <ul className="space-y-6">
          {list.map((a) => (
            <li key={a.slug}>
              <Link href={`/${lang}/stati/${a.slug}`} className="block p-5 rounded-2xl transition-all hover:opacity-90" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }}>
                <span className="block font-cormorant font-semibold text-2xl mb-2" style={{ color: "#F5F0E8" }}>
                  {a.title}
                </span>
                <span className="block text-sm" style={{ color: "rgba(245,240,232,0.72)" }}>
                  {a.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
