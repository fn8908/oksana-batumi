// Виды объектов для меню "Купить"/"Аренда" и страниц /prodazha/<вид>, /arenda/<вид>
import type { Lang } from "@/lib/i18n";
import type { Listing } from "@/lib/listings";

export type Deal = "sale" | "rent";
export type KindSlug = "kvartiry" | "studii" | "villy";

export const KINDS: Record<Deal, KindSlug[]> = {
  sale: ["kvartiry", "studii", "villy"],
  rent: ["kvartiry", "studii"],
};

export function kindOf(l: Listing): KindSlug {
  return l.kind === "studio" ? "studii" : l.kind === "villa" ? "villy" : "kvartiry";
}

type Text = {
  all: string;
  buyHead: string;
  rentHead: string;
  tgTitle: string;
  tgText: string;
  label: Record<KindSlug, string>;
  sale: Record<KindSlug, string>; // заголовок страницы продажи
  rent: Record<"kvartiry" | "studii", string>;
};

export const KIND_TEXT: Record<Lang, Text> = {
  ru: {
    all: "Все объекты",
    buyHead: "Купить в Батуми",
    rentHead: "Аренда на долгий срок",
    tgTitle: "Подпишитесь на Telegram-канал",
    tgText: "Новые объекты, цены и видео - первыми.",
    label: { kvartiry: "Квартиры", studii: "Студии", villy: "Виллы" },
    sale: { kvartiry: "Квартиры на продажу в Батуми", studii: "Студии на продажу в Батуми", villy: "Виллы на продажу в Батуми и Гонио" },
    rent: { kvartiry: "Аренда квартир в Батуми на долгий срок", studii: "Аренда студий в Батуми на долгий срок" },
  },
  en: {
    all: "All properties",
    buyHead: "Buy in Batumi",
    rentHead: "Long-term rent",
    tgTitle: "Follow our Telegram channel",
    tgText: "New listings, prices and videos first.",
    label: { kvartiry: "Apartments", studii: "Studios", villy: "Villas" },
    sale: { kvartiry: "Apartments for sale in Batumi", studii: "Studios for sale in Batumi", villy: "Villas for sale in Batumi and Gonio" },
    rent: { kvartiry: "Long-term apartment rentals in Batumi", studii: "Long-term studio rentals in Batumi" },
  },
  ka: {
    all: "ყველა ობიექტი",
    buyHead: "იყიდე ბათუმში",
    rentHead: "გრძელვადიანი ქირა",
    tgTitle: "გამოიწერეთ ჩვენი Telegram-არხი",
    tgText: "ახალი ობიექტები, ფასები და ვიდეოები პირველებმა.",
    label: { kvartiry: "ბინები", studii: "სტუდიოები", villy: "ვილები" },
    sale: { kvartiry: "იყიდება ბინები ბათუმში", studii: "იყიდება სტუდიოები ბათუმში", villy: "იყიდება ვილები ბათუმსა და გონიოში" },
    rent: { kvartiry: "ბინების გრძელვადიანი ქირა ბათუმში", studii: "სტუდიოების გრძელვადიანი ქირა ბათუმში" },
  },
  tr: {
    all: "Tüm ilanlar",
    buyHead: "Batum'da satın al",
    rentHead: "Uzun dönem kiralık",
    tgTitle: "Telegram kanalımıza abone olun",
    tgText: "Yeni ilanlar, fiyatlar ve videolar ilk sizde.",
    label: { kvartiry: "Daireler", studii: "Stüdyolar", villy: "Villalar" },
    sale: { kvartiry: "Batum'da satılık daireler", studii: "Batum'da satılık stüdyolar", villy: "Batum ve Gonio'da satılık villalar" },
    rent: { kvartiry: "Batum'da uzun dönem kiralık daireler", studii: "Batum'da uzun dönem kiralık stüdyolar" },
  },
  uk: {
    all: "Усі об'єкти",
    buyHead: "Купити в Батумі",
    rentHead: "Оренда на тривалий термін",
    tgTitle: "Підпишіться на Telegram-канал",
    tgText: "Нові об'єкти, ціни та відео - першими.",
    label: { kvartiry: "Квартири", studii: "Студії", villy: "Вілли" },
    sale: { kvartiry: "Квартири на продаж у Батумі", studii: "Студії на продаж у Батумі", villy: "Вілли на продаж у Батумі та Гоніо" },
    rent: { kvartiry: "Довгострокова оренда квартир у Батумі", studii: "Довгострокова оренда студій у Батумі" },
  },
  he: {
    all: "כל הנכסים",
    buyHead: "לקנות בבטומי",
    rentHead: "השכרה לטווח ארוך",
    tgTitle: "הצטרפו לערוץ הטלגרם שלנו",
    tgText: "נכסים חדשים, מחירים וסרטונים - ראשונים.",
    label: { kvartiry: "דירות", studii: "סטודיו", villy: "וילות" },
    sale: { kvartiry: "דירות למכירה בבטומי", studii: "דירות סטודיו למכירה בבטומי", villy: "וילות למכירה בבטומי ובגוניו" },
    rent: { kvartiry: "השכרת דירות לטווח ארוך בבטומי", studii: "השכרת דירות סטודיו לטווח ארוך בבטומי" },
  },
  lv: {
    all: "Visi objekti",
    buyHead: "Pirkt Batumi",
    rentHead: "Ilgtermiņa īre",
    tgTitle: "Abonējiet mūsu Telegram kanālu",
    tgText: "Jauni objekti, cenas un video - pirmajiem.",
    label: { kvartiry: "Dzīvokļi", studii: "Studijas", villy: "Villas" },
    sale: { kvartiry: "Dzīvokļi pārdošanā Batumi", studii: "Studijas pārdošanā Batumi", villy: "Villas pārdošanā Batumi un Gonio" },
    rent: { kvartiry: "Dzīvokļu ilgtermiņa īre Batumi", studii: "Studiju ilgtermiņa īre Batumi" },
  },
  et: {
    all: "Kõik objektid",
    buyHead: "Osta Batumis",
    rentHead: "Pikaajaline üür",
    tgTitle: "Liituge meie Telegrami kanaliga",
    tgText: "Uued objektid, hinnad ja videod - teie näete neid esimesena.",
    label: { kvartiry: "Korterid", studii: "Stuudiod", villy: "Villad" },
    sale: { kvartiry: "Müügis korterid Batumis", studii: "Müügis stuudiod Batumis", villy: "Müügis villad Batumis ja Gonios" },
    rent: { kvartiry: "Pikaajaline korterite üür Batumis", studii: "Pikaajaline stuudiote üür Batumis" },
  },
  lt: {
    all: "Visi objektai",
    buyHead: "Pirkti Batumyje",
    rentHead: "Ilgalaikė nuoma",
    tgTitle: "Prenumeruokite mūsų Telegram kanalą",
    tgText: "Nauji objektai, kainos ir vaizdo įrašai - jums pirmiems.",
    label: { kvartiry: "Butai", studii: "Studijos", villy: "Vilos" },
    sale: { kvartiry: "Parduodami butai Batumyje", studii: "Parduodamos studijos Batumyje", villy: "Parduodamos vilos Batumyje ir Gonio" },
    rent: { kvartiry: "Ilgalaikė butų nuoma Batumyje", studii: "Ilgalaikė studijų nuoma Batumyje" },
  },
  pl: {
    all: "Wszystkie oferty",
    buyHead: "Kup w Batumi",
    rentHead: "Wynajem długoterminowy",
    tgTitle: "Zasubskrybuj nasz kanał na Telegramie",
    tgText: "Nowe oferty, ceny i wideo - jako pierwsi.",
    label: { kvartiry: "Mieszkania", studii: "Kawalerki", villy: "Wille" },
    sale: { kvartiry: "Mieszkania na sprzedaż w Batumi", studii: "Kawalerki na sprzedaż w Batumi", villy: "Wille na sprzedaż w Batumi i Gonio" },
    rent: { kvartiry: "Wynajem długoterminowy mieszkań w Batumi", studii: "Wynajem długoterminowy kawalerek w Batumi" },
  },
};

export function kindTitle(lang: Lang, deal: Deal, kind: KindSlug): string {
  const t = KIND_TEXT[lang];
  return deal === "sale" ? t.sale[kind] : t.rent[kind as "kvartiry" | "studii"];
}
