"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { listings } from "@/lib/listings";
import ListingCard from "./ListingCard";
import SectionTitle from "./SectionTitle";

// На главной - только лучшие предложения, как на whitewill; все объекты - на /prodazha и /arenda
const BEST = ["villa-gonio-2", "abashidze-60", "black-sea-line-40"]; // inasaridze-7-80 скрыт 07.12.2026

export default function SaleCatalog() {
  const { t, lang } = useLanguage();
  const sale = BEST.map((s) => listings.find((l) => l.slug === s)!).filter(Boolean);

  return (
    <section id="sale" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle title={t("sale.bestTitle")} subtitle={t("sale.subtitle")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sale.map((l) => (
            <ListingCard key={l.slug} l={l} lang={lang} />
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href={`/${lang}/prodazha`}
            className="px-7 py-3.5 rounded-full font-semibold text-sm text-center transition-all hover:opacity-90"
            style={{ background: "#C9A96E", color: "#0F1C2E", textDecoration: "none" }}
          >
            {t("sale.all")} →
          </Link>
          <Link
            href={`/${lang}/arenda`}
            className="px-7 py-3.5 rounded-full font-semibold text-sm text-center transition-all hover:bg-white/10"
            style={{ border: "1px solid rgba(201,169,110,0.5)", color: "#C9A96E", textDecoration: "none" }}
          >
            {t("rentBlock.title")} →
          </Link>
        </div>

        <div
          className="mt-8 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start"
          style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.3)" }}
        >
          <div>
            <h3 className="font-cormorant font-semibold text-2xl mb-1" style={{ color: "#F5F0E8" }}>
              {t("sale.moreTitle")}
            </h3>
            <p className="text-sm" style={{ color: "rgba(245,240,232,0.72)" }}>
              {t("sale.moreText")}
            </p>
          </div>
          <a
            href="#contact-form"
            className="flex-shrink-0 px-7 py-3.5 rounded-full font-semibold text-sm transition-all hover:opacity-90"
            style={{ background: "#C9A96E", color: "#0F1C2E", textDecoration: "none" }}
          >
            {t("hero.cta1")}
          </a>
        </div>
      </div>
    </section>
  );
}
