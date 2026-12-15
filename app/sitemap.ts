import { MetadataRoute } from "next";
import { listings } from "@/lib/listings";
import { KINDS } from "@/lib/kinds";
import { LANGS } from "@/lib/i18n";
import { complexes } from "@/lib/complexes";
import { ARTICLE_LANGS, getArticles } from "@/lib/articles";
import { PODBORKI_LANGS, podborki } from "@/lib/podborki";
import { KUPIT_IZ, getKupitIz } from "@/lib/kupitIz";
import { PEREEZD_LANGS, getPereezd, pereezdPages } from "@/lib/pereezd";
import { getPage } from "@/lib/md";
import { CATEGORIES, INFO, SECTION_LANGS, USLUGI } from "@/lib/sections";

const SITE = "https://batumi-realty.org";

// Каждая страница на каждом языке, со ссылками на остальные языковые версии
const pages: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/prodazha", changeFrequency: "weekly", priority: 0.9 },
  { path: "/arenda", changeFrequency: "weekly", priority: 0.9 },
  ...KINDS.sale.map((k) => ({ path: `/prodazha/${k}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ...KINDS.rent.map((k) => ({ path: `/arenda/${k}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ...listings.map((l) => ({
    path: `/obekty/${l.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  })),
  { path: "/vladeltsam", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Страницы жилых комплексов - английский и русский
  const zhk = complexes.flatMap((c) =>
    (["en", "ru"] as const).map((lang) => ({
      url: `${SITE}/${lang}/zhk/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: { en: `${SITE}/en/zhk/${c.slug}`, ru: `${SITE}/ru/zhk/${c.slug}` } },
    }))
  );
  // Подборки - только русский и английский
  const podb = PODBORKI_LANGS.flatMap((lang) => [
    { url: `${SITE}/${lang}/podborki`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    ...podborki.map((p) => ({
      url: `${SITE}/${lang}/podborki/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      alternates: { languages: { ru: `${SITE}/ru/podborki/${p.slug}`, en: `${SITE}/en/podborki/${p.slug}` } },
    })),
  ]);
  // Статьи и их рубрики - русский, английский, грузинский (где есть тексты)
  const stati = ARTICLE_LANGS.filter((lang) => getArticles(lang).length).flatMap((lang) => [
    { url: `${SITE}/${lang}/stati`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 },
    ...CATEGORIES.filter((c) => getArticles(lang).some((x) => x.category === c.slug)).map((c) => ({
      url: `${SITE}/${lang}/stati/rubrika/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...getArticles(lang).map((a) => ({
      url: `${SITE}/${lang}/stati/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);
  // Страницы для покупателей из Израиля и Балтии
  const kupitIz = KUPIT_IZ.flatMap((p) =>
    p.langs.filter((lang) => getKupitIz(lang, p.slug)).map((lang) => ({
      url: `${SITE}/${lang}/kupit-iz/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: Object.fromEntries(p.langs.filter((l) => getKupitIz(l, p.slug)).map((l) => [l, `${SITE}/${l}/kupit-iz/${p.slug}`])) },
    }))
  );
  // Раздел "Переезд в Грузию"
  const pereezd = PEREEZD_LANGS.filter((lang) => getPereezd(lang, "index")).flatMap((lang) => [
    { url: `${SITE}/${lang}/pereezd`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    ...pereezdPages(lang).map((t) => ({
      url: `${SITE}/${lang}/pereezd/${t.slug}`,
      lastModified: new Date(t.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]);
  // Услуги, "О компании", "Отзывы", "Контакты", карта сайта
  const sections = SECTION_LANGS.flatMap((lang) => [
    ...["index", ...USLUGI.map((u) => u.slug)].flatMap((slug) => {
      const p = getPage("uslugi", lang, slug);
      const path = slug === "index" ? "/uslugi" : `/uslugi/${slug}`;
      return p ? [{ url: `${SITE}/${lang}${path}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.8 }] : [];
    }),
    ...INFO.flatMap((i) => {
      const p = getPage("info", lang, i.slug);
      return p ? [{ url: `${SITE}/${lang}/${i.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.5 }] : [];
    }),
    { url: `${SITE}/${lang}/karta-sayta`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.3 },
  ]);
  return [...zhk, ...podb, ...stati, ...sections, ...kupitIz, ...pereezd, ...pages.flatMap(({ path, changeFrequency, priority }) =>
    LANGS.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE}/${l}${path}`])),
      },
    }))
  )];
}
