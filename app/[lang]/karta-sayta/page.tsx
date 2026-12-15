import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import { Crumbs } from "@/components/SectionParts";
import { getArticles } from "@/lib/articles";
import { complexes } from "@/lib/complexes";
import { messages } from "@/lib/i18n";
import { KINDS, KIND_TEXT } from "@/lib/kinds";
import { KUPIT_IZ, getKupitIz } from "@/lib/kupitIz";
import { listings } from "@/lib/listings";
import { getPage } from "@/lib/md";
import { pereezdPages } from "@/lib/pereezd";
import { PODBORKI_LANGS, podborki } from "@/lib/podborki";
import { CATEGORIES, INFO, SECTION_LANGS, SECTION_T, USLUGI, isSectionLang } from "@/lib/sections";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return SECTION_LANGS.map((lang) => ({ lang }));
}

const DESC = {
  ru: "Все страницы сайта Batumi Realty: объекты на продажу и в аренду, услуги, статьи, переезд в Грузию, жилые комплексы.",
  en: "All pages of the Batumi Realty website: properties for sale and rent, services, articles, moving to Georgia, residential complexes.",
  ka: "Batumi Realty-ის საიტის ყველა გვერდი: გასაყიდი და გასაქირავებელი ობიექტები, სერვისები, სტატიები.",
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isSectionLang(lang)) return {};
  return {
    title: SECTION_T[lang].sitemap,
    description: DESC[lang],
    alternates: { canonical: `/${lang}/karta-sayta`, languages: Object.fromEntries(SECTION_LANGS.map((l) => [l, `/${l}/karta-sayta`])) },
  };
}

// Карта сайта для людей и поисковых роботов: все разделы, у которых есть страницы на этом языке
export default async function SitemapPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isSectionLang(lang)) notFound();
  const t = SECTION_T[lang];
  const m = messages[lang];
  const k = KIND_TEXT[lang];
  const articles = getArticles(lang);
  const pereezd = pereezdPages(lang);
  const hasPodborki = (PODBORKI_LANGS as readonly string[]).includes(lang);
  const hasZhk = lang !== "ka";

  const groups: { title: string; href?: string; links: [string, string][] }[] = [
    {
      title: k.buyHead,
      href: `/${lang}/prodazha`,
      links: [
        ...KINDS.sale.map((kind): [string, string] => [`/${lang}/prodazha/${kind}`, k.sale[kind]]),
        ...listings.filter((l) => l.deal === "sale").map((l): [string, string] => [`/${lang}/obekty/${l.slug}`, m.listings[l.slug].title]),
      ],
    },
    {
      title: k.rentHead,
      href: `/${lang}/arenda`,
      links: [
        ...KINDS.rent.map((kind): [string, string] => [`/${lang}/arenda/${kind}`, k.rent[kind as "kvartiry" | "studii"]]),
        ...listings.filter((l) => l.deal === "rent").map((l): [string, string] => [`/${lang}/obekty/${l.slug}`, m.listings[l.slug].title]),
      ],
    },
    {
      title: t.uslugi,
      href: `/${lang}/uslugi`,
      links: USLUGI.filter((u) => getPage("uslugi", lang, u.slug)).map((u): [string, string] => [`/${lang}/uslugi/${u.slug}`, u.label[lang]]),
    },
    ...CATEGORIES.map((c) => ({
      title: `${t.articles} / ${c.label[lang]}`,
      href: `/${lang}/stati/rubrika/${c.slug}`,
      links: articles.filter((a) => a.category === c.slug).map((a): [string, string] => [`/${lang}/stati/${a.slug}`, a.title]),
    })),
    { title: t.moving, href: `/${lang}/pereezd`, links: pereezd.map((p): [string, string] => [`/${lang}/pereezd/${p.slug}`, p.title]) },
    {
      title: t.selections,
      href: `/${lang}/podborki`,
      links: hasPodborki ? podborki.map((p): [string, string] => [`/${lang}/podborki/${p.slug}`, p[lang as "ru" | "en"].h1]) : [],
    },
    { title: t.complexes, links: hasZhk ? complexes.map((c): [string, string] => [`/${lang}/zhk/${c.slug}`, c.name]) : [] },
    {
      title: t.info,
      links: [
        ...INFO.filter((i) => getPage("info", lang, i.slug)).map((i): [string, string] => [`/${lang}/${i.slug}`, i.label[lang]]),
        [`/${lang}/vladeltsam`, m.owners.heading] as [string, string],
        ...KUPIT_IZ.map((p) => getKupitIz(lang, p.slug)).flatMap((a): [string, string][] => (a ? [[`/${lang}/kupit-iz/${a.slug}`, a.title]] : [])),
        [`/${lang}/privacy`, m.footer.privacy] as [string, string],
      ],
    },
  ].filter((g) => g.links.length > 0);

  return (
    <>
      <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
        <div className="max-w-3xl mx-auto">
          <Crumbs lang={lang} items={[{ name: t.sitemap }]} />
          <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mb-8" style={{ color: "#F5F0E8" }}>
            {t.sitemap}
          </h1>
          {groups.map((g) => (
            <section key={g.title} className="mb-8">
              <h2 className="font-cormorant font-semibold text-2xl mb-3" style={{ color: "#F5F0E8" }}>
                {g.href ? <Link href={g.href}>{g.title}</Link> : g.title}
              </h2>
              <ul className="space-y-2">
                {g.links.map(([href, text]) => (
                  <li key={href}>
                    <Link href={href} className="underline text-sm" style={{ color: "#C9A96E" }}>
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
