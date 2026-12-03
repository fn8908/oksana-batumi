"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { KATALOGI, KAT_TEXT, LENTA } from "@/lib/katalogi";

// "Авторские каталоги объектов" - по образцу whitewill.ru: лента картинок медленно едет влево без конца,
// справа поверх неё лежат обложки каталогов-журналов; кнопка и обложки открывают окно выбора каталога.
const CSS = `
@keyframes kat-run { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.kat-track { animation: kat-run 140s linear infinite; }
.kat-lenta:hover .kat-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .kat-track { animation: none; } }
.kat-mag { transition: transform .35s ease, box-shadow .35s ease; }
.kat-mag:hover { box-shadow: 0 30px 60px rgba(0,0,0,.6); }
.kat-mag-a { transform: rotate(-9deg); } .kat-mag-a:hover { transform: rotate(-6deg) translateY(-8px); }
.kat-mag-b { transform: rotate(7deg); } .kat-mag-b:hover { transform: rotate(4deg) translateY(-8px); }
`;

// серебристая рамка, как у журнала на whitewill
const frame = {
  padding: "10px",
  background: "linear-gradient(135deg, #ffffff 0%, #b9bec6 22%, #f3f4f6 45%, #9aa1ab 68%, #e9ebee 100%)",
  borderRadius: "4px",
  boxShadow: "0 20px 45px rgba(0,0,0,.5)",
};

export default function Katalogi() {
  const { lang } = useLanguage();
  const k = KAT_TEXT[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const mag = (i: 0 | 1, cls: string) => (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={`kat-mag ${cls} block w-full cursor-pointer`}
      style={frame}
      aria-label={`${k.button}: ${k.items[KATALOGI[i].id].name}`}
    >
      <img src={KATALOGI[i].cover} alt={k.items[KATALOGI[i].id].name} className="block w-full h-auto" />
    </button>
  );

  return (
    <section id="katalogi" className="py-24 overflow-hidden">
      <style>{CSS}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-cormorant font-semibold text-4xl lg:text-5xl uppercase mb-6 lg:max-w-[55%]" style={{ color: "#F5F0E8" }}>
          {k.title}
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:max-w-[55%]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex-shrink-0 px-7 py-3.5 rounded-md font-semibold text-sm uppercase tracking-wide transition-all hover:opacity-90 cursor-pointer"
            style={{ background: "#C9A96E", color: "#0F1C2E" }}
          >
            {k.button}
          </button>
          <p className="font-nunito text-base" style={{ color: "rgba(245,240,232,0.75)" }}>
            {k.subtitle}
          </p>
        </div>
      </div>

      <div className="relative mt-12">
        {/* бегущая лента; dir=ltr, чтобы на иврите ехала так же */}
        <div className="kat-lenta overflow-hidden" dir="ltr">
          <div className="kat-track flex w-max gap-4 sm:gap-6">
            {[...LENTA, ...LENTA].map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setOpen(true)}
                aria-hidden={i >= LENTA.length}
                tabIndex={i >= LENTA.length ? -1 : 0}
                aria-label={k.button}
                className="flex-shrink-0 p-3 sm:p-5 rounded-md cursor-pointer"
                style={{ background: "#16283f", boxShadow: "0 0 30px rgba(201,169,110,0.12)" }}
              >
                <img src={src} alt="" loading="lazy" className="block w-[130px] h-[130px] sm:w-[190px] sm:h-[190px] rounded-sm object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* обложки: на компьютере лежат поверх ленты справа, на телефоне - под ней */}
        <div className="hidden lg:block absolute right-[6%] top-1/2 -translate-y-1/2 w-[440px] h-[420px] pointer-events-none">
          <div className="absolute left-0 top-6 w-[250px] pointer-events-auto">{mag(0, "kat-mag-a")}</div>
          <div className="absolute right-0 top-0 w-[250px] pointer-events-auto">{mag(1, "kat-mag-b")}</div>
        </div>
        <div className="lg:hidden flex justify-center gap-6 px-4 mt-10">
          <div className="w-[42%] max-w-[220px]">{mag(0, "kat-mag-a")}</div>
          <div className="w-[42%] max-w-[220px]">{mag(1, "kat-mag-b")}</div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: "rgba(5,12,22,0.8)", backdropFilter: "blur(6px)" }}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={k.choose}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-10"
            style={{ background: "#0F1C2E", border: "1px solid rgba(201,169,110,0.35)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute top-3 end-4 text-3xl leading-none cursor-pointer"
              style={{ color: "rgba(245,240,232,0.7)" }}
              aria-label={k.close}
            >
              ×
            </button>
            <h3 className="font-cormorant font-semibold text-3xl uppercase mb-8 text-center" style={{ color: "#F5F0E8" }}>
              {k.choose}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {KATALOGI.map((c) => (
                <a
                  key={c.id}
                  href={c.file}
                  target="_blank"
                  rel="noopener"
                  className="group flex flex-col rounded-xl overflow-hidden transition-all hover:-translate-y-1"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none" }}
                >
                  <img src={c.cover} alt={k.items[c.id].name} className="w-full h-56 object-cover object-top" />
                  <div className="p-5 flex flex-col flex-1">
                    <span className="font-cormorant font-semibold text-2xl mb-1" style={{ color: "#F5F0E8" }}>
                      {k.items[c.id].name}
                    </span>
                    <span className="text-sm mb-3" style={{ color: "rgba(245,240,232,0.72)" }}>
                      {k.items[c.id].desc}
                    </span>
                    <span className="text-xs mb-4" style={{ color: "rgba(245,240,232,0.5)" }}>
                      PDF · {k.items[c.id].meta}
                      {k.langNote && ` · ${k.langNote}`}
                    </span>
                    <span
                      className="mt-auto text-center px-5 py-3 rounded-md font-semibold text-sm uppercase tracking-wide group-hover:opacity-90"
                      style={{ background: "#C9A96E", color: "#0F1C2E" }}
                    >
                      {k.download}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
