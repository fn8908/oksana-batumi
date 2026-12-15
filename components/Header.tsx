"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage, Lang } from "@/context/LanguageContext";
import { KINDS, KIND_TEXT, type Deal } from "@/lib/kinds";
import { KAT_TEXT, MAG_BG } from "@/lib/katalogi";
import { TG_CHANNEL_URL } from "@/lib/contacts";
import { CATEGORIES, SECTION_T, isSectionLang } from "@/lib/sections";

const LANG_OPTIONS: { code: Lang; flag: string; label: string }[] = [
  { code: "ka", flag: "🇬🇪", label: "KA" },
  { code: "en", flag: "🇬🇧", label: "EN" },
  { code: "uk", flag: "🇺🇦", label: "UK" },
  { code: "ru", flag: "🇷🇺", label: "RU" },
  { code: "tr", flag: "🇹🇷", label: "TR" },
  { code: "he", flag: "🇮🇱", label: "HE" },
  { code: "lv", flag: "🇱🇻", label: "LV" },
  { code: "et", flag: "🇪🇪", label: "ET" },
  { code: "lt", flag: "🇱🇹", label: "LT" },
  { code: "pl", flag: "🇵🇱", label: "PL" },
];

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mega, setMega] = useState<Deal | null>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // "Купить" и "Аренда" первыми, как на whitewill: ведут на страницы с объектами,
  // при наведении - окно с видами объектов и каталогом. Остальное - якоря главной.
  const navItems: { key: string; id: string; href?: string; deal?: Deal }[] = [
    { key: "nav.buy", id: "sale", href: `/${lang}/prodazha`, deal: "sale" },
    { key: "nav.rent", id: "rent", href: `/${lang}/arenda`, deal: "rent" },
    { key: "nav.process", id: "how-it-works" },
    { key: "nav.districts", id: "neighborhoods" },
    { key: "nav.faq", id: "faq" },
  ];
  const kt = KIND_TEXT[lang];
  const base = (d: Deal) => `/${lang}/${d === "sale" ? "prodazha" : "arenda"}`;
  const subLinks = (d: Deal) => [
    { href: base(d), label: kt.all },
    ...KINDS[d].map((k) => ({ href: `${base(d)}/${k}`, label: kt.label[k] })),
  ];

  const current = LANG_OPTIONS.find((l) => l.code === lang) ?? LANG_OPTIONS[0];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(15,28,46,0.95)" : "rgba(15,28,46,0.4)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
        borderBottom: scrolled
          ? "1px solid rgba(201,169,110,0.15)"
          : "1px solid transparent",
      }}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" onMouseLeave={() => setMega(null)}>
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer"
            onClick={() => scrollTo("hero")}
          >
            <span
              className="font-cormorant font-bold text-xl lg:text-2xl tracking-wider"
              style={{ color: "#C9A96E" }}
            >
              BATUMI
            </span>
            <span
              className="font-cormorant font-semibold text-xl lg:text-2xl tracking-wider ml-1"
              style={{ color: "#F5F0E8" }}
            >
              REALTY
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6 whitespace-nowrap">
            {navItems.map((item) => item.deal ? (
              <a
                key={item.key}
                href={item.href}
                onMouseEnter={() => setMega(item.deal!)}
                className="nav-pop text-sm font-nunito font-semibold px-4 py-2 rounded-full transition-colors duration-200"
                style={
                  mega === item.deal
                    ? { background: "#F5F0E8", color: "#0F1C2E" }
                    : { color: "rgba(245,240,232,0.9)" }
                }
              >
                {t(item.key)}
              </a>
            ) : (
              <button
                key={item.key}
                onClick={() => scrollTo(item.id)}
                onMouseEnter={() => setMega(null)}
                className="nav-pop text-sm font-nunito transition-colors duration-200 hover:opacity-100"
                style={{ color: "rgba(245,240,232,0.75)" }}
              >
                {t(item.key)}
              </button>
            ))}
            {(lang === "ru" || lang === "en") && (
              <a
                href={`/${lang}/pereezd`}
                className="hidden xl:inline nav-pop text-sm font-nunito transition-colors duration-200 hover:opacity-100"
                style={{ color: "rgba(245,240,232,0.75)" }}
              >
                {lang === "en" ? "Relocation" : "Переезд"}
              </a>
            )}
            {isSectionLang(lang) && (
              <a
                href={`/${lang}/uslugi`}
                className="nav-pop text-sm font-nunito transition-colors duration-200 hover:opacity-100"
                style={{ color: "rgba(245,240,232,0.75)" }}
              >
                {SECTION_T[lang].uslugi}
              </a>
            )}
            {isSectionLang(lang) && (
              <a
                href={`/${lang}/stati`}
                className="hidden xl:inline nav-pop text-sm font-nunito transition-colors duration-200 hover:opacity-100"
                style={{ color: "rgba(245,240,232,0.75)" }}
              >
                {CATEGORIES[2].label[lang]}
              </a>
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Language dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="nav-pop flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  color: "#F5F0E8",
                }}
              >
                <span>{current.flag}</span>
                <span>{current.label}</span>
                <span style={{ fontSize: "8px", opacity: 0.6 }}>▾</span>
              </button>

              {langOpen && (
                <div
                  className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden z-50 w-28"
                  style={{
                    background: "rgba(15,28,46,0.98)",
                    border: "1px solid rgba(201,169,110,0.25)",
                    backdropFilter: "blur(20px)",
                    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
                  }}
                >
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold transition-all duration-150 hover:opacity-100"
                      style={{
                        background:
                          lang === opt.code
                            ? "rgba(201,169,110,0.15)"
                            : "transparent",
                        color:
                          lang === opt.code
                            ? "#C9A96E"
                            : "rgba(245,240,232,0.7)",
                        borderLeft:
                          lang === opt.code
                            ? "2px solid #C9A96E"
                            : "2px solid transparent",
                      }}
                    >
                      <span>{opt.flag}</span>
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA button */}
            <button
              onClick={() => scrollTo("contact-form")}
              className="nav-pop hidden sm:block text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90"
              style={{ background: "#C9A96E", color: "#0F1C2E" }}
            >
              {t("nav.cta")}
            </button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ color: "#F5F0E8" }}
            >
              <div
                className="w-5 h-0.5 mb-1 transition-all"
                style={{
                  background: "#F5F0E8",
                  transform: menuOpen
                    ? "rotate(45deg) translate(2px,2px)"
                    : "none",
                }}
              />
              <div
                className="w-5 h-0.5 mb-1"
                style={{ background: menuOpen ? "transparent" : "#F5F0E8" }}
              />
              <div
                className="w-5 h-0.5 transition-all"
                style={{
                  background: "#F5F0E8",
                  transform: menuOpen
                    ? "rotate(-45deg) translate(2px,-2px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>

        {/* Окно "Купить"/"Аренда" на ПК */}
        {mega && (
          <div
            className="hidden lg:grid absolute left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 top-full grid-cols-3 gap-6 p-8 rounded-2xl"
            style={{ background: "#F5F0E8", color: "#0F1C2E", boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}
          >
            <div>
              <p className="text-sm mb-4" style={{ color: "rgba(15,28,46,0.5)" }}>
                {mega === "sale" ? kt.buyHead : kt.rentHead}
              </p>
              {subLinks(mega).map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block py-2 text-base font-nunito hover:opacity-70"
                  style={{ color: "#0F1C2E", textDecoration: "none" }}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <a
              href={TG_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl p-6 flex flex-col hover:opacity-90"
              style={{ background: "rgba(15,28,46,0.06)", color: "#0F1C2E", textDecoration: "none" }}
            >
              <span className="font-semibold text-lg">{kt.tgTitle}</span>
              <span className="text-sm mt-2" style={{ color: "rgba(15,28,46,0.7)" }}>{kt.tgText}</span>
              <span className="mt-auto self-start px-5 py-2.5 rounded-full text-sm font-semibold" style={{ background: "#26A5E4", color: "#fff" }}>
                Telegram →
              </span>
            </a>
            <div className="rounded-xl p-6 flex flex-col items-center text-center" style={{ background: "rgba(15,28,46,0.06)" }}>
              <span className="font-semibold text-lg">{KAT_TEXT[lang].title}</span>
              <img src={MAG_BG} alt="" className="w-28 h-36 object-cover rounded-md my-4 shadow-lg" style={{ transform: "rotate(-4deg)" }} />
              <a
                href={`/${lang}#katalog`}
                onClick={() => setMega(null)}
                className="w-full px-5 py-3 rounded-lg text-sm font-semibold hover:opacity-90"
                style={{ background: "#C9A96E", color: "#0F1C2E", textDecoration: "none" }}
              >
                {KAT_TEXT[lang].button}
              </a>
            </div>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="lg:hidden py-4 border-t"
            style={{ borderColor: "rgba(201,169,110,0.2)" }}
          >
            {navItems.map((item) => item.deal ? (
              <div key={item.key} className="py-2 px-2">
                <a
                  href={item.href}
                  className="block py-1 text-sm font-nunito font-semibold"
                  style={{ color: "#C9A96E" }}
                >
                  {t(item.key)}
                </a>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                  {subLinks(item.deal).slice(1).map((l) => (
                    <a key={l.href} href={l.href} className="text-sm font-nunito" style={{ color: "rgba(245,240,232,0.8)" }}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <button
                key={item.key}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left py-3 px-2 text-sm font-nunito"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {t(item.key)}
              </button>
            ))}
            {(lang === "ru" || lang === "en") && (
              <a
                href={`/${lang}/pereezd`}
                className="block w-full text-left py-3 px-2 text-sm font-nunito"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {lang === "en" ? "Moving to Georgia" : "Переезд в Грузию"}
              </a>
            )}
            {isSectionLang(lang) && (
              <a
                href={`/${lang}/uslugi`}
                className="block w-full text-left py-3 px-2 text-sm font-nunito"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {SECTION_T[lang].uslugi}
              </a>
            )}
            {isSectionLang(lang) && (
              <a
                href={`/${lang}/stati`}
                className="block w-full text-left py-3 px-2 text-sm font-nunito"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {CATEGORIES[2].label[lang]}
              </a>
            )}
            <button
              onClick={() => scrollTo("contact-form")}
              className="mt-3 w-full text-sm font-semibold px-4 py-2.5 rounded-full"
              style={{ background: "#C9A96E", color: "#0F1C2E" }}
            >
              {t("nav.cta")}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
