import Link from "next/link";
import Footer from "@/components/Footer";
import { Crumbs } from "@/components/SectionParts";
import { getArticles } from "@/lib/articles";
import { CATEGORIES, SECTION_T, type SectionLang } from "@/lib/sections";

export const ARTICLES_T: Record<SectionLang, { title: string; intro: string }> = {
  ru: { title: "Статьи о недвижимости и жизни в Батуми", intro: "Как купить квартиру в Батуми, оформить ВНЖ, какие налоги платить, какой район выбрать и чем живёт город - простыми словами, с цифрами и источниками." },
  en: { title: "Articles on property and life in Batumi", intro: "How to buy an apartment in Batumi, get a residence permit, what taxes to pay, which district to choose and what the city is like - in plain words, with figures and sources." },
  ka: { title: "სტატიები ბათუმის უძრავ ქონებასა და ცხოვრებაზე", intro: "როგორ ვიყიდოთ ბინა ბათუმში, რა გადასახადებია, რომელი უბანი ავირჩიოთ და რით ცხოვრობს ქალაქი - მარტივად, ციფრებითა და წყაროებით." },
};

// Список статей: все или одной рубрики, с вкладками рубрик
export default function ArticleList({ lang, cat }: { lang: SectionLang; cat?: string }) {
  const t = SECTION_T[lang];
  const all = getArticles(lang);
  const list = cat ? all.filter((a) => a.category === cat) : all;
  const category = CATEGORIES.find((c) => c.slug === cat);
  const title = category ? `${category.label[lang]} - ${ARTICLES_T[lang].title.toLowerCase()}` : ARTICLES_T[lang].title;
  const tab = (slug: string | undefined, label: string) => (
    <Link
      key={label}
      href={slug ? `/${lang}/stati/rubrika/${slug}` : `/${lang}/stati`}
      className="shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap"
      style={slug === cat ? { background: "#C9A96E", color: "#0F1C2E", border: "1px solid #C9A96E" } : { color: "#C9A96E", border: "1px solid rgba(201,169,110,0.4)" }}
    >
      {label}
    </Link>
  );

  return (
    <>
      <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
        <div className="max-w-3xl mx-auto">
          <Crumbs lang={lang} items={category ? [{ name: t.articles, href: `/${lang}/stati` }, { name: category.label[lang] }] : [{ name: t.articles }]} />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-4" style={{ color: "#F5F0E8" }}>
            {title}
          </h1>
          <p className="text-base mb-6" style={{ color: "rgba(245,240,232,0.72)" }}>
            {ARTICLES_T[lang].intro}
          </p>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
            {tab(undefined, t.allArticles)}
            {CATEGORIES.filter((c) => all.some((a) => a.category === c.slug)).map((c) => tab(c.slug, c.label[lang]))}
          </div>
          <ul className="space-y-6">
            {list.map((a) => (
              <li key={a.slug}>
                <Link href={`/${lang}/stati/${a.slug}`} className="block p-5 rounded-2xl transition-all hover:opacity-90" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }}>
                  <span className="block text-xs mb-2" style={{ color: "rgba(245,240,232,0.5)" }}>
                    {a.date.split("-").reverse().join(".")} · {CATEGORIES.find((c) => c.slug === a.category)?.label[lang]}
                  </span>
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
      <Footer />
    </>
  );
}
