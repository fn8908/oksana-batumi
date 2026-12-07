"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ymGoal } from "@/lib/ym";
import { getSource } from "@/lib/source";
import { KATALOGI, KAT_TEXT, LENTA, MAG_BG, fileFor, katLang, metaFor, type KatId } from "@/lib/katalogi";

// "Авторские каталоги объектов" - по образцу whitewill.ru: лента фото медленно едет влево без конца,
// справа поверх неё лежит обложка-журнал. Кнопка, фото и журнал открывают окно:
// выбор каталога -> форма (заявка уходит в Telegram) -> скачивание PDF.
const CSS = `
@keyframes kat-run { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.kat-track { animation: kat-run 150s linear infinite; }
.kat-mag { container-type: inline-size; transition: transform .4s ease; }
.kat-tilt { transform: rotate(-14deg); } .kat-tilt:hover { transform: rotate(-11deg) translateY(-6px); }
.kat-in { width: 100%; padding: 14px 16px; background: rgba(255,255,255,0.04); border: 1px solid rgba(245,240,232,0.22);
  color: #F5F0E8; font-size: 15px; letter-spacing: .04em; outline: none; border-radius: 2px; }
.kat-in:focus { border-color: #C9A96E; }
.kat-in::placeholder { color: rgba(245,240,232,0.5); text-transform: uppercase; font-size: 13px; letter-spacing: .12em; }
`;

// голографическая серебристая рамка, как у журнала на whitewill
const HOLO =
  "linear-gradient(115deg, #f4f4f4 0%, #9ea3aa 16%, #ffffff 28%, #c5cad0 40%, #e6efff 48%, #bdf2e8 53%, #f1d9ff 58%, #a3a9b1 70%, #ffffff 84%, #8b9199 100%)";

function Magazine({ top, title, sub, bg }: { top: string; title: string; sub: string; bg: string }) {
  return (
    <div className="kat-mag w-full aspect-square" style={{ padding: "3.4%", background: HOLO, boxShadow: "0 30px 70px rgba(0,0,0,.65)" }}>
      <div
        className="relative w-full h-full overflow-hidden flex flex-col items-center text-center"
        style={{ background: `linear-gradient(180deg, rgba(6,12,22,.55), rgba(6,12,22,.82)), url(${bg}) center/cover`, color: "#fff" }}
      >
        <span className="font-nunito uppercase" style={{ marginTop: "30cqw", fontSize: "3cqw", letterSpacing: ".45em" }}>
          {top}
        </span>
        <span className="font-cormorant uppercase" style={{ marginTop: "3cqw", fontSize: "9.5cqw", lineHeight: 1.02, padding: "0 6cqw" }}>
          {title}
        </span>
        <span className="font-nunito" style={{ marginTop: "auto", marginBottom: "9cqw", fontSize: "3.1cqw", lineHeight: 1.45, padding: "0 12cqw", opacity: 0.9 }}>
          {sub}
        </span>
      </div>
    </div>
  );
}

export default function Katalogi() {
  const { lang } = useLanguage();
  const k = KAT_TEXT[lang];
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<KatId | null>(null);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [state, setState] = useState<"form" | "sending" | "done">("form");

  const close = () => {
    setOpen(false);
    setPick(null);
    setState("form");
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Кнопка "Скачать каталог" в меню шапки ведёт на /<lang>#katalog - открываем окно выбора
  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash !== "#katalog") return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      document.getElementById("katalogi")?.scrollIntoView({ behavior: "smooth" });
      setOpen(true);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const cat = KATALOGI.find((c) => c.id === pick);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cat || !agree || !name.trim() || !contact.trim()) return;
    setState("sending");
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          deal_type: "buy",
          comment: [`Скачал каталог: ${KAT_TEXT.ru.items[cat.id].name} (${katLang(lang).toUpperCase()})`, email.trim() && `E-mail: ${email.trim()}`].filter(Boolean).join("\n"),
          lang,
          traffic: getSource(),
        }),
      });
      ymGoal("catalog_download");
    } finally {
      setState("done");
      const a = document.createElement("a");
      a.href = fileFor(cat.id, lang);
      a.download = "";
      a.click();
    }
  };

  const mag = <Magazine top={k.magTop} title={k.magTitle} sub={k.magSub} bg={MAG_BG} />;

  return (
    <section id="katalogi" className="pt-24 pb-36 overflow-hidden" style={{ background: "#0a1422" }}>
      <style>{CSS}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-cormorant font-semibold text-4xl lg:text-6xl uppercase mb-8 lg:max-w-[55%]" style={{ color: "#F5F0E8", lineHeight: 1.05 }}>
          {k.title}
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:max-w-[55%]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex-shrink-0 px-9 py-4 font-semibold text-xs uppercase tracking-widest transition-all hover:opacity-90 cursor-pointer"
            style={{ background: "#C9A96E", color: "#0F1C2E", borderRadius: "2px" }}
          >
            {k.button}
          </button>
          <p className="font-nunito text-base" style={{ color: "rgba(245,240,232,0.75)" }}>
            {k.subtitle}
          </p>
        </div>
      </div>

      <div className="relative mt-14">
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
                className="flex-shrink-0 p-3 sm:p-5 cursor-pointer"
                style={{ background: "#13233a", boxShadow: "0 0 40px rgba(170,200,230,0.10)" }}
              >
                <img src={src} alt="" loading="lazy" className="block w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* журнал: на компьютере лежит поверх ленты справа, на телефоне - под ней */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={k.button}
          className="kat-tilt hidden lg:block absolute right-[8%] top-1/2 -translate-y-1/2 w-[400px] cursor-pointer"
          style={{ marginTop: "-30px" }}
        >
          {mag}
        </button>
        <button type="button" onClick={() => setOpen(true)} aria-label={k.button} className="kat-tilt lg:hidden block w-[72%] max-w-[320px] mx-auto mt-14 cursor-pointer">
          {mag}
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
          style={{ background: "rgba(3,8,15,0.78)", backdropFilter: "blur(8px)" }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={k.choose}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto grid lg:grid-cols-2"
            style={{ background: "#03080f", border: "1px solid rgba(245,240,232,0.08)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-3 end-3 z-10 w-11 h-11 rounded-full flex items-center justify-center text-2xl cursor-pointer"
              style={{ background: "#fff", color: "#03080f" }}
              aria-label={k.close}
            >
              ×
            </button>

            <div className="p-6 sm:p-12">
              {!cat && (
                <>
                  <h3 className="font-cormorant text-4xl uppercase mb-10" style={{ color: "#F5F0E8" }}>
                    {k.choose}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {KATALOGI.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setPick(c.id)}
                        className="w-full py-5 px-4 uppercase text-sm tracking-wider transition-colors cursor-pointer hover:border-[#C9A96E]"
                        style={{ background: "#0b141f", color: "#F5F0E8", border: "1px solid rgba(245,240,232,0.12)" }}
                      >
                        {k.items[c.id].name}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {cat && (
                <>
                  <button type="button" onClick={() => { setPick(null); setState("form"); }} className="text-xs uppercase tracking-wider mb-6 cursor-pointer" style={{ color: "#C9A96E" }}>
                    {k.back}
                  </button>
                  <h3 className="font-cormorant text-4xl uppercase mb-4" style={{ color: "#F5F0E8", lineHeight: 1.05 }}>
                    {k.items[cat.id].name}
                  </h3>
                  <p className="text-base mb-8" style={{ color: "rgba(245,240,232,0.8)" }}>
                    {k.items[cat.id].desc}
                  </p>

                  {state === "done" ? (
                    <>
                      <p className="text-base mb-6" style={{ color: "#F5F0E8" }}>
                        {k.ready}
                      </p>
                      <a
                        href={fileFor(cat.id, lang)}
                        target="_blank"
                        rel="noopener"
                        className="block text-center w-full py-4 text-sm uppercase tracking-widest"
                        style={{ background: "#C9A96E", color: "#0F1C2E", textDecoration: "none" }}
                      >
                        {k.open}
                      </a>
                    </>
                  ) : (
                    <form onSubmit={submit} className="flex flex-col gap-4">
                      <input className="kat-in" required value={contact} onChange={(e) => setContact(e.target.value)} placeholder={k.contact} autoComplete="tel" />
                      <input className="kat-in" required value={name} onChange={(e) => setName(e.target.value)} placeholder={k.name} autoComplete="name" />
                      <input className="kat-in" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={k.email} autoComplete="email" />
                      <label className="flex gap-3 items-start text-xs cursor-pointer" style={{ color: "rgba(245,240,232,0.75)" }}>
                        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 accent-[#C9A96E]" />
                        <span>
                          {k.consent}{" "}
                          <a href={`/${lang}/privacy`} target="_blank" className="underline" style={{ color: "rgba(245,240,232,0.75)" }}>
                            {k.privacy}
                          </a>
                        </span>
                      </label>
                      <button
                        type="submit"
                        disabled={!agree || state === "sending"}
                        className="w-full py-4 text-sm uppercase tracking-widest transition-opacity cursor-pointer disabled:cursor-not-allowed"
                        style={{ background: "#C9A96E", color: "#0F1C2E", opacity: agree ? 1 : 0.45 }}
                      >
                        {state === "sending" ? k.sending : k.button}
                      </button>
                      {!agree && (
                        <p className="text-xs" style={{ color: "rgba(245,240,232,0.55)" }}>
                          {k.needConsent}
                        </p>
                      )}
                    </form>
                  )}

                  <ul className="mt-6 space-y-2 text-xs" style={{ color: "rgba(245,240,232,0.7)" }}>
                    <li>🔒 {k.noShare}</li>
                    <li>
                      📄 PDF · {metaFor(cat.id, lang)}
                      {k.langNote && ` · ${k.langNote}`}
                    </li>
                  </ul>
                </>
              )}
            </div>

            {/* справа - журнал выбранного каталога; до выбора - общий, размытый, как на whitewill */}
            <div
              className="hidden lg:flex items-center justify-center p-12 overflow-hidden"
              style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(201,169,110,0.18), transparent 65%)" }}
            >
              <div className="w-[78%] rotate-[-8deg]" style={{ filter: cat ? "none" : "blur(6px)", transition: "filter .4s ease" }}>
                {cat ? (
                  <Magazine top={k.magTop} title={k.items[cat.id].name} sub={k.items[cat.id].desc} bg={cat.bg} />
                ) : (
                  mag
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
