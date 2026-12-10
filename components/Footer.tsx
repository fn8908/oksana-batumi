"use client";

import { useLanguage } from "@/context/LanguageContext";

const anchorIds = ["sale", "neighborhoods", "how-it-works", "contact-form"];

// Страницы для покупателей из других стран (lib/kupitIz.ts) - только языки, где есть текст
const KUPIT_IZ_LINKS: Record<string, [string, string][]> = {
  ru: [["izrailya", "Покупателям из Израиля"], ["baltii", "Покупателям из Балтии"], ["ukrainy", "Покупателям из Украины"], ["kazahstana", "Покупателям из Казахстана"]],
  en: [["izrailya", "Buyers from Israel"], ["baltii", "Buyers from the Baltics"]],
  he: [["izrailya", "לקונים מישראל"]],
  uk: [["ukrainy", "Покупцям з України"]],
  lv: [["baltii", "Pircējiem no Baltijas"]],
  et: [["baltii", "Ostjatele Baltimaadest"]],
  lt: [["baltii", "Pirkėjams iš Baltijos šalių"]],
};

export default function Footer() {
  const { t, tArr, lang } = useLanguage();

  const links = tArr<string>("footer.links");

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="pt-14 pb-28 sm:pb-14 px-4 sm:px-6 lg:px-8"
      style={{
        background: "#080f1a",
        borderTop: "1px solid rgba(201,169,110,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 mb-10">
          {/* Column 1: Logo + tagline */}
          <div>
            <div className="mb-3">
              <span
                className="font-cormorant font-bold text-2xl tracking-wider"
                style={{ color: "#C9A96E" }}
              >
                BATUMI
              </span>
              <span
                className="font-cormorant font-semibold text-2xl tracking-wider ml-1"
                style={{ color: "#F5F0E8" }}
              >
                REALTY
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-2"
              style={{ color: "rgba(245,240,232,0.65)" }}
            >
              {t("footer.tagline")}
            </p>
            <p
              className="text-xs"
              style={{ color: "rgba(245,240,232,0.45)" }}
            >
              {t("footer.copyright")}
            </p>
            <a
              href={`/${lang}/privacy`}
              className="text-xs underline"
              style={{ color: "rgba(245,240,232,0.45)" }}
            >
              {t("footer.privacy")}
            </a>
          </div>

          {/* Column 2: Links */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "rgba(245,240,232,0.55)" }}
            >
              {t("footer.nav")}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => scrollTo(anchorIds[i])}
                    className="text-sm transition-colors hover:text-gold text-left"
                    style={{ color: "rgba(245,240,232,0.75)" }}
                  >
                    {link}
                  </button>
                </li>
              ))}
              {(lang === "ru" || lang === "en") && (
                <li>
                  <a
                    href={`/${lang}/pereezd`}
                    className="text-sm transition-colors hover:text-gold"
                    style={{ color: "rgba(245,240,232,0.75)" }}
                  >
                    {lang === "en" ? "Moving to Georgia" : "Переезд в Грузию"}
                  </a>
                </li>
              )}
              {(lang === "ru" || lang === "en") && (
                <li>
                  <a
                    href={`/${lang}/stati`}
                    className="text-sm transition-colors hover:text-gold"
                    style={{ color: "rgba(245,240,232,0.75)" }}
                  >
                    {lang === "ru" ? "Блог" : "Blog"}
                  </a>
                </li>
              )}
              {(KUPIT_IZ_LINKS[lang] ?? []).map(([slug, text]) => (
                <li key={slug}>
                  <a
                    href={`/${lang}/kupit-iz/${slug}`}
                    className="text-sm transition-colors hover:text-gold"
                    style={{ color: "rgba(245,240,232,0.75)" }}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Schedule */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{ color: "rgba(245,240,232,0.55)" }}
            >
              {t("footer.contacts")}
            </h4>
            <div
              className="flex items-start gap-3 p-4 rounded-xl"
              style={{
                background: "rgba(201,169,110,0.06)",
                border: "1px solid rgba(201,169,110,0.12)",
              }}
            >
              <span className="text-xl mt-0.5">🕘</span>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(245,240,232,0.8)" }}
              >
                {t("footer.schedule")}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(245,240,232,0.45)" }}
          >
            Made with ❤️ for Batumi real estate community
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "#4ECDC4" }}
            />
            <span
              className="text-xs"
              style={{ color: "rgba(245,240,232,0.55)" }}
            >
              Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
