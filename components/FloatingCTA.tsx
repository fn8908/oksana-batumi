"use client";

import { useEffect, useState } from "react";
import { ymGoal } from "@/lib/ym";
import { useLanguage } from "@/context/LanguageContext";
import { TG_URL, WA_URL, TIKTOK_EN_URL } from "@/lib/contacts";
import { SocialIcon, socialStyle } from "@/components/vice/ViceFloating";

// EN, TR, HE -> английский канал; KA, RU, UK -> русский
const YT_RU = "https://www.youtube.com/channel/UCTXjFpssnnLvfBZavhTz1jw/";
const YT_EN = "https://www.youtube.com/channel/UC5wNLVrfLXr0DLcDRHMibyg/";

type Kind = "telegram" | "whatsapp" | "instagram" | "youtube" | "tiktok";

// Плавающие кнопки: только фирменные круглые логотипы (03.12.2026), как в неоновой версии
export default function FloatingCTA() {
  const { t, lang } = useLanguage();
  const isEn = ["en", "tr", "he", "lv", "et", "lt", "pl"].includes(lang);
  const YT_URL = isEn ? YT_EN : YT_RU;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show after 1.5s — catches paid ad traffic that bounces before scrolling
    const timer = setTimeout(() => setVisible(true), 1500);
    const onScroll = () => { if (window.scrollY > 80) setVisible(true); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const fade: React.CSSProperties = {
    transition: "opacity 0.35s ease, transform 0.35s ease, scale 0.2s ease",
    opacity: visible ? 1 : 0,
    pointerEvents: visible ? "auto" : "none",
    transform: visible ? "translateY(0)" : "translateY(16px)",
  };

  const links: { kind: Kind; href: string; label: string; goal?: string }[] = [
    { kind: "telegram", href: TG_URL, label: t("floatingCta.telegram"), goal: "telegram_floating_click" },
    { kind: "whatsapp", href: WA_URL, label: "WhatsApp", goal: "whatsapp_floating_click" },
    { kind: "youtube", href: YT_URL, label: t("floatingCta.youtube") },
    // ТикТок пока только английский (14.12.2026); русский аккаунт добавить для ru/uk/ka, когда появится
    ...(isEn ? [{ kind: "tiktok" as Kind, href: TIKTOK_EN_URL, label: "TikTok" }] : []),
  ];

  const icon = (l: (typeof links)[number], size: number, extra: React.CSSProperties, cls: string) => (
    <a
      key={l.kind + size}
      href={l.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={l.label}
      title={l.label}
      onClick={() => l.goal && ymGoal(l.goal)}
      className={cls}
      style={{ ...socialStyle(l.kind, size), ...extra }}
    >
      <SocialIcon kind={l.kind} size={size} />
    </a>
  );

  return (
    <>
      {/* Телефон: панель внизу - четыре логотипа и "получить подборку" */}
      <div
        className="sm:hidden flex items-center gap-2 p-2"
        style={{
          ...fade,
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 50,
          background: "rgba(15,28,46,0.96)",
          borderTop: "1px solid rgba(201,169,110,0.3)",
          paddingBottom: "calc(8px + env(safe-area-inset-bottom))",
        }}
      >
        {links.map((l) => icon(l, 44, {}, "inline-flex shrink-0 active:scale-95 transition-transform"))}
        <a
          href="#contact-form"
          className="flex-1 flex items-center justify-center py-3 rounded-xl font-semibold text-sm text-center"
          style={{ background: "#C9A96E", color: "#0F1C2E", textDecoration: "none" }}
        >
          {t("hero.cta1")}
        </a>
      </div>

      {/* Компьютер: четыре логотипа столбиком справа */}
      {links.map((l, i) =>
        icon(l, 52, { ...fade, position: "fixed", right: "20px", bottom: `${24 + i * 64}px`, zIndex: 50 }, "hidden sm:inline-flex transition-transform hover:scale-110"),
      )}
    </>
  );
}
