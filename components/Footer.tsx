"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PHONE, PHONE_HREF, TG_CHANNEL_URL, TG_URL, WA_URL } from "@/lib/contacts";
import { KINDS, KIND_TEXT } from "@/lib/kinds";
import { CATEGORIES, INFO, SECTION_T, USLUGI, isSectionLang } from "@/lib/sections";

// Якоря на главной - для языков, где нет разделов "Услуги" и "Статьи"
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

const headStyle = { color: "rgba(245,240,232,0.55)" };
const linkStyle = { color: "rgba(245,240,232,0.75)" };

function Column({ title, links, children }: { title: string; links: [string, string][]; children?: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-widest mb-5" style={headStyle}>
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map(([href, text]) => (
          <li key={href}>
            <a
              href={href}
              className="text-sm transition-colors hover:text-gold"
              style={linkStyle}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

// Подвал: каталог, услуги, информация, контакты (как у порталов недвижимости)
export default function Footer() {
  const { t, tArr, lang } = useLanguage();
  const k = KIND_TEXT[lang];
  const kupitIz = (KUPIT_IZ_LINKS[lang] ?? []).map(([slug, text]): [string, string] => [`/${lang}/kupit-iz/${slug}`, text]);

  const catalog: [string, string][] = [
    ...KINDS.sale.map((kind): [string, string] => [`/${lang}/prodazha/${kind}`, k.label[kind]]),
    [`/${lang}/arenda`, k.rentHead],
    [`/${lang}/vladeltsam`, t("owners.heading")],
  ];
  const contacts: [string, string][] = [
    [PHONE_HREF, PHONE],
    [WA_URL, "WhatsApp"],
    [TG_URL, "Telegram"],
    [TG_CHANNEL_URL, lang === "ru" ? "Telegram-канал с объектами" : "Telegram channel"],
  ];

  let middle: React.ReactNode;
  if (isSectionLang(lang)) {
    const s = SECTION_T[lang];
    contacts.push([`/${lang}/kontakty`, s.writeUs]);
    middle = (
      <>
        <Column title={s.uslugiFooter} links={[...USLUGI.map((u): [string, string] => [`/${lang}/uslugi/${u.slug}`, u.label[lang]]), [`/${lang}/uslugi`, s.uslugi]]} />
        <Column
          title={s.info}
          links={[
            ...INFO.filter((i) => i.slug !== "kontakty").map((i): [string, string] => [`/${lang}/${i.slug}`, i.label[lang]]),
            ...CATEGORIES.map((c): [string, string] => [`/${lang}/stati/rubrika/${c.slug}`, `${s.articles} / ${c.label[lang]}`]),
            ...(lang === "ka" ? [] : [[`/${lang}/pereezd`, s.moving] as [string, string]]),
            ...kupitIz,
            [`/${lang}/karta-sayta`, s.sitemap],
          ]}
        />
      </>
    );
  } else {
    middle = <Column title={t("footer.nav")} links={[...tArr<string>("footer.links").map((text, i): [string, string] => [`/${lang}#${anchorIds[i]}`, text]), ...kupitIz]} />;
  }

  return (
    <footer
      className="pt-14 pb-28 sm:pb-14 px-4 sm:px-6 lg:px-8"
      style={{
        background: "#080f1a",
        borderTop: "1px solid rgba(201,169,110,0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${isSectionLang(lang) ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-10 sm:gap-8 mb-10`}>
          <Column title={k.buyHead} links={catalog} />
          {middle}
          <Column title={t("footer.contacts")} links={contacts}>
            <p className="text-sm leading-relaxed mt-5" style={{ color: "rgba(245,240,232,0.55)" }}>
              {t("footer.schedule")}
            </p>
          </Column>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div>
            <a href={`/${lang}`}>
              <span className="font-cormorant font-bold text-xl tracking-wider" style={{ color: "#C9A96E" }}>
                BATUMI
              </span>
              <span className="font-cormorant font-semibold text-xl tracking-wider ml-1" style={{ color: "#F5F0E8" }}>
                REALTY
              </span>
            </a>
            <p className="text-xs mt-1" style={{ color: "rgba(245,240,232,0.45)" }}>
              {t("footer.tagline")}
            </p>
          </div>
          <div className="text-center sm:text-end">
            <p className="text-xs" style={{ color: "rgba(245,240,232,0.45)" }}>
              {t("footer.copyright")}
            </p>
            <a href={`/${lang}/privacy`} className="text-xs underline" style={{ color: "rgba(245,240,232,0.45)" }}>
              {t("footer.privacy")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
