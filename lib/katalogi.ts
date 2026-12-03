// Раздел "Авторские каталоги объектов" (03.12.2026): тексты на 6 языков и файлы в public/katalogi/.
// Сами каталоги только на русском, поэтому в остальных языках у файла стоит пометка о языке.
import type { Lang } from "@/lib/i18n";

export const KATALOGI = [
  { id: "novostroyki", file: "/katalogi/novostroyki-batumi.pdf", cover: "/katalogi/cover-novostroyki.jpg" },
  { id: "tempo", file: "/katalogi/tempo-batumi.pdf", cover: "/katalogi/cover-tempo.jpg" },
] as const;

// картинки бегущей ленты - иллюстрации из самих каталогов
export const LENTA = Array.from({ length: 11 }, (_, i) => `/katalogi/${String(i + 1).padStart(2, "0")}.jpg`);

type Text = {
  title: string;
  subtitle: string;
  button: string;
  choose: string;
  download: string;
  close: string;
  langNote: string; // пусто - каталог на языке страницы
  items: Record<(typeof KATALOGI)[number]["id"], { name: string; desc: string; meta: string }>;
};

export const KAT_TEXT: Record<Lang, Text> = {
  ru: {
    title: "Авторские каталоги объектов",
    subtitle: "Выберите и скачайте pdf-каталог новостроек Батуми: фото, цены, сроки сдачи и районы.",
    button: "Скачать каталог",
    choose: "Выберите каталог",
    download: "Скачать PDF",
    close: "Закрыть",
    langNote: "",
    items: {
      novostroyki: { name: "Новостройки Батуми", desc: "41 жилой комплекс: районы на карте, цены, сроки сдачи", meta: "40 страниц · 17,5 МБ" },
      tempo: { name: "Tempo в Батуми", desc: "Queen's Residence, Serenade и Sensa: планировки, цены, сроки сдачи", meta: "28 страниц · 10 МБ" },
    },
  },
  en: {
    title: "Signature property catalogues",
    subtitle: "Choose and download a PDF catalogue of new developments in Batumi: photos, prices, completion dates and districts.",
    button: "Download catalogue",
    choose: "Choose a catalogue",
    download: "Download PDF",
    close: "Close",
    langNote: "in Russian",
    items: {
      novostroyki: { name: "New developments in Batumi", desc: "41 residential complexes: districts on the map, prices, completion dates", meta: "40 pages · 17.5 MB" },
      tempo: { name: "Tempo in Batumi", desc: "Queen's Residence, Serenade and Sensa: layouts, prices, completion dates", meta: "28 pages · 10 MB" },
    },
  },
  uk: {
    title: "Авторські каталоги об'єктів",
    subtitle: "Оберіть і завантажте pdf-каталог новобудов Батумі: фото, ціни, терміни здачі та райони.",
    button: "Завантажити каталог",
    choose: "Оберіть каталог",
    download: "Завантажити PDF",
    close: "Закрити",
    langNote: "російською",
    items: {
      novostroyki: { name: "Новобудови Батумі", desc: "41 житловий комплекс: райони на мапі, ціни, терміни здачі", meta: "40 сторінок · 17,5 МБ" },
      tempo: { name: "Tempo у Батумі", desc: "Queen's Residence, Serenade і Sensa: планування, ціни, терміни здачі", meta: "28 сторінок · 10 МБ" },
    },
  },
  tr: {
    title: "Özel emlak katalogları",
    subtitle: "Batum'daki yeni projelerin PDF kataloğunu seçin ve indirin: fotoğraflar, fiyatlar, teslim tarihleri ve semtler.",
    button: "Kataloğu indir",
    choose: "Katalog seçin",
    download: "PDF indir",
    close: "Kapat",
    langNote: "Rusça",
    items: {
      novostroyki: { name: "Batum'da yeni projeler", desc: "41 konut projesi: haritada semtler, fiyatlar, teslim tarihleri", meta: "40 sayfa · 17,5 MB" },
      tempo: { name: "Batum'da Tempo", desc: "Queen's Residence, Serenade ve Sensa: daire planları, fiyatlar, teslim tarihleri", meta: "28 sayfa · 10 MB" },
    },
  },
  ka: {
    title: "ობიექტების საავტორო კატალოგები",
    subtitle: "აირჩიეთ და ჩამოტვირთეთ ბათუმის ახალი კორპუსების PDF კატალოგი: ფოტოები, ფასები, ჩაბარების ვადები და უბნები.",
    button: "კატალოგის ჩამოტვირთვა",
    choose: "აირჩიეთ კატალოგი",
    download: "PDF-ის ჩამოტვირთვა",
    close: "დახურვა",
    langNote: "რუსულ ენაზე",
    items: {
      novostroyki: { name: "ბათუმის ახალი კორპუსები", desc: "41 საცხოვრებელი კომპლექსი: უბნები რუკაზე, ფასები, ჩაბარების ვადები", meta: "40 გვერდი · 17,5 MB" },
      tempo: { name: "Tempo ბათუმში", desc: "Queen's Residence, Serenade და Sensa: გეგმარებები, ფასები, ჩაბარების ვადები", meta: "28 გვერდი · 10 MB" },
    },
  },
  he: {
    title: "קטלוגי נכסים בעריכתנו",
    subtitle: "בחרו והורידו קטלוג PDF של פרויקטים חדשים בבטומי: תמונות, מחירים, מועדי מסירה ושכונות.",
    button: "הורדת קטלוג",
    choose: "בחרו קטלוג",
    download: "הורדת PDF",
    close: "סגירה",
    langNote: "ברוסית",
    items: {
      novostroyki: { name: "פרויקטים חדשים בבטומי", desc: "41 מתחמי מגורים: שכונות על המפה, מחירים, מועדי מסירה", meta: "40 עמודים · 17.5 MB" },
      tempo: { name: "Tempo בבטומי", desc: "Queen's Residence, Serenade ו-Sensa: תוכניות דירה, מחירים, מועדי מסירה", meta: "28 עמודים · 10 MB" },
    },
  },
};
