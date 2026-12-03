import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PODBORKI_INDEX, PODBORKI_LANGS, podborkaListings, podborki } from "@/lib/podborki";

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return PODBORKI_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "ru" && lang !== "en") return {};
  return {
    title: PODBORKI_INDEX[lang].title,
    description: PODBORKI_INDEX[lang].intro,
    alternates: { canonical: `/${lang}/podborki`, languages: { ru: "/ru/podborki", en: "/en/podborki" } },
  };
}

export default async function PodborkiPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (lang !== "ru" && lang !== "en") notFound();

  return (
    <main className="min-h-screen px-4 py-10" style={{ background: "#0F1C2E" }}>
      <div className="max-w-3xl mx-auto">
        <Link href={`/${lang}`} className="text-sm" style={{ color: "#C9A96E" }}>
          ← Batumi Realty
        </Link>
        <h1 className="font-cormorant font-semibold text-4xl lg:text-5xl mt-6 mb-4" style={{ color: "#F5F0E8" }}>
          {PODBORKI_INDEX[lang].title}
        </h1>
        <p className="text-base mb-10" style={{ color: "rgba(245,240,232,0.72)" }}>
          {PODBORKI_INDEX[lang].intro}
        </p>
        <ul className="space-y-6">
          {podborki.map((p) => (
            <li key={p.slug}>
              <Link href={`/${lang}/podborki/${p.slug}`} className="block p-5 rounded-2xl transition-all hover:opacity-90" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.25)" }}>
                <span className="block font-cormorant font-semibold text-2xl mb-2" style={{ color: "#F5F0E8" }}>
                  {p[lang].h1}
                </span>
                <span className="block text-sm" style={{ color: "#C9A96E" }}>
                  {lang === "ru" ? "Объектов" : "Listings"}: {podborkaListings(p).length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
