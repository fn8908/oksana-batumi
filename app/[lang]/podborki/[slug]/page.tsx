import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import SelectionForm from "@/components/SelectionForm";
import FloatingCTA from "@/components/FloatingCTA";
import { PODBORKI_INDEX, PODBORKI_LANGS, podborkaListings, podborki } from "@/lib/podborki";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return PODBORKI_LANGS.flatMap((lang) => podborki.map((p) => ({ lang, slug: p.slug })));
}

function find(lang: string, slug: string) {
  if (lang !== "ru" && lang !== "en") return undefined;
  const p = podborki.find((x) => x.slug === slug);
  return p && { p, lang: lang as "ru" | "en" };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const f = find(lang, slug);
  if (!f) return {};
  const t = f.p[f.lang];
  return {
    title: t.title,
    description: t.intro,
    alternates: {
      canonical: `/${lang}/podborki/${slug}`,
      languages: { ru: `/ru/podborki/${slug}`, en: `/en/podborki/${slug}` },
    },
  };
}

export default async function PodborkaPage({ params }: { params: Params }) {
  const { lang: rawLang, slug } = await params;
  const f = find(rawLang, slug);
  if (!f) notFound();
  const { p, lang } = f;
  const t = p[lang];
  const muted = { color: "rgba(245,240,232,0.72)" };

  return (
    <main className="min-h-screen" style={{ background: "#0F1C2E" }}>
      <div className="max-w-5xl mx-auto px-4 pt-10">
        <Link href={`/${lang}/podborki`} className="text-sm" style={{ color: "#C9A96E" }}>
          ← {PODBORKI_INDEX[lang].title}
        </Link>
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mt-6 mb-4" style={{ color: "#F5F0E8" }}>
          {t.h1}
        </h1>
        <p className="text-base mb-6 max-w-3xl leading-relaxed" style={muted}>
          {t.intro}
        </p>
        {t.note && (
          <p
            className="text-sm mb-6 max-w-3xl leading-relaxed px-4 py-3 rounded-xl"
            style={{ background: "rgba(201,169,110,0.12)", color: "#F5F0E8", border: "1px solid rgba(201,169,110,0.35)" }}
          >
            {t.note.text}{" "}
            <Link href={t.note.link} className="underline" style={{ color: "#C9A96E" }}>
              {t.note.linkText}
            </Link>
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          {podborkaListings(p).map((l) => (
            <ListingCard key={l.slug} l={l} lang={lang} />
          ))}
        </div>
      </div>

      {/* subject уходит владельцу в Telegram - по-русски, с названием подборки */}
      <SelectionForm subject={`Заявка на подборку: ${p.ru.h1}`} />

      <div className="max-w-5xl mx-auto px-4 pb-28 sm:pb-16">
        <h2 className="font-cormorant font-semibold text-3xl mb-4" style={{ color: "#F5F0E8" }}>
          {lang === "ru" ? "Другие подборки" : "More collections"}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {podborki
            .filter((x) => x.slug !== p.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/${lang}/podborki/${x.slug}`}
                  className="inline-block text-sm px-4 py-2 rounded-full"
                  style={{ color: "#C9A96E", border: "1px solid rgba(201,169,110,0.35)" }}
                >
                  {x[lang].h1}
                </Link>
              </li>
            ))}
        </ul>
      </div>
      <FloatingCTA />
    </main>
  );
}
