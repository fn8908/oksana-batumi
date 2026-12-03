// Раздел "Авторские каталоги объектов" (03.12.2026): тексты на 6 языков и файлы в public/katalogi/.
// Каталоги есть на русском, английском и грузинском: ka - грузинский, ru - русский, остальные языки - английский.
import type { Lang } from "@/lib/i18n";

export const KATALOGI = [
  { id: "novostroyki", base: "novostroyki-batumi", bg: "/katalogi/mag-novostroyki.jpg" },
  { id: "tempo", base: "tempo-batumi", bg: "/katalogi/mag-tempo.jpg" },
] as const;
export type KatId = (typeof KATALOGI)[number]["id"];

// какой файл скачивает посетитель: язык каталога по языку сайта
export function katLang(lang: Lang): "ru" | "ka" | "en" {
  return lang === "ru" || lang === "ka" ? lang : "en";
}
export function fileFor(id: KatId, lang: Lang): string {
  const base = KATALOGI.find((c) => c.id === id)!.base;
  const l = katLang(lang);
  return l === "ru" ? `/katalogi/${base}.pdf` : `/katalogi/${base}-${l}.pdf`;
}

// бегущая лента - фото комплексов Батуми из каталогов
export const LENTA = Array.from({ length: 12 }, (_, i) => `/katalogi/foto-${String(i + 1).padStart(2, "0")}.jpg`);
export const MAG_BG = "/katalogi/mag-batumi.jpg";

type Text = {
  title: string;
  subtitle: string;
  button: string;
  choose: string;
  close: string;
  back: string;
  magTop: string; // надпись над названием на обложке
  magTitle: string;
  magSub: string;
  contact: string;
  name: string;
  email: string;
  consent: string;
  privacy: string;
  needConsent: string;
  noShare: string;
  sending: string;
  ready: string;
  open: string;
  langNote: string; // пусто - каталог на языке страницы, иначе - пометка "на английском"
  items: Record<KatId, { name: string; desc: string; meta: string }>;
};

export const KAT_TEXT: Record<Lang, Text> = {
  ru: {
    title: "Авторские каталоги объектов",
    subtitle: "Выберите и скачайте pdf-каталог с лучшими новостройками Батуми.",
    button: "Скачать каталог",
    choose: "Выберите каталог",
    close: "Закрыть",
    back: "← Все каталоги",
    magTop: "Каталог",
    magTitle: "Недвижимость Батуми",
    magSub: "Новостройки у моря. Комплексы Tempo. Районы, цены и сроки сдачи.",
    contact: "Телефон, WhatsApp или Telegram",
    name: "Имя",
    email: "E-mail (необязательно)",
    consent: "Даю согласие на обработку моих персональных данных для обработки заявки и связи со мной.",
    privacy: "Политика конфиденциальности",
    needConsent: "Для отправки формы отметьте согласие на обработку персональных данных.",
    noShare: "Не передаём третьим лицам",
    sending: "Отправляем...",
    ready: "Спасибо! Каталог скачивается. Если загрузка не началась, нажмите кнопку.",
    open: "Открыть каталог",
    langNote: "",
    items: {
      novostroyki: { name: "Новостройки Батуми", desc: "41 жилой комплекс: районы на карте, цены, сроки сдачи.", meta: "40 страниц · 17,5 МБ" },
      tempo: { name: "Tempo в Батуми", desc: "Queen's Residence, Serenade и Sensa: планировки, цены, сроки сдачи.", meta: "28 страниц · 10 МБ" },
    },
  },
  en: {
    title: "Signature property catalogues",
    subtitle: "Choose and download a PDF catalogue of the best new developments in Batumi.",
    button: "Download catalogue",
    choose: "Choose a catalogue",
    close: "Close",
    back: "← All catalogues",
    magTop: "Catalogue",
    magTitle: "Batumi Real Estate",
    magSub: "New buildings by the sea. Tempo projects. Districts, prices and completion dates.",
    contact: "Phone, WhatsApp or Telegram",
    name: "Name",
    email: "E-mail (optional)",
    consent: "I agree to the processing of my personal data to handle my request and contact me.",
    privacy: "Privacy policy",
    needConsent: "To send the form, please tick the consent to personal data processing.",
    noShare: "We never share your data with third parties",
    sending: "Sending...",
    ready: "Thank you! The catalogue is downloading. If it did not start, press the button.",
    open: "Open catalogue",
    langNote: "",
    items: {
      novostroyki: { name: "New developments in Batumi", desc: "41 residential complexes: districts on the map, prices, completion dates.", meta: "40 pages · 17.4 MB" },
      tempo: { name: "Tempo in Batumi", desc: "Queen's Residence, Serenade and Sensa: layouts, prices, completion dates.", meta: "28 pages · 9.9 MB" },
    },
  },
  uk: {
    title: "Авторські каталоги об'єктів",
    subtitle: "Оберіть і завантажте pdf-каталог з найкращими новобудовами Батумі.",
    button: "Завантажити каталог",
    choose: "Оберіть каталог",
    close: "Закрити",
    back: "← Усі каталоги",
    magTop: "Каталог",
    magTitle: "Нерухомість Батумі",
    magSub: "Новобудови біля моря. Комплекси Tempo. Райони, ціни та терміни здачі.",
    contact: "Телефон, WhatsApp або Telegram",
    name: "Ім'я",
    email: "E-mail (необов'язково)",
    consent: "Даю згоду на обробку моїх персональних даних для обробки заявки та зв'язку зі мною.",
    privacy: "Політика конфіденційності",
    needConsent: "Щоб надіслати форму, позначте згоду на обробку персональних даних.",
    noShare: "Не передаємо третім особам",
    sending: "Надсилаємо...",
    ready: "Дякуємо! Каталог завантажується. Якщо завантаження не почалося, натисніть кнопку.",
    open: "Відкрити каталог",
    langNote: "англійською",
    items: {
      novostroyki: { name: "Новобудови Батумі", desc: "41 житловий комплекс: райони на мапі, ціни, терміни здачі.", meta: "40 сторінок · 17,4 МБ" },
      tempo: { name: "Tempo у Батумі", desc: "Queen's Residence, Serenade і Sensa: планування, ціни, терміни здачі.", meta: "28 сторінок · 9,9 МБ" },
    },
  },
  tr: {
    title: "Özel emlak katalogları",
    subtitle: "Batum'un en iyi yeni projelerini içeren PDF kataloğu seçin ve indirin.",
    button: "Kataloğu indir",
    choose: "Katalog seçin",
    close: "Kapat",
    back: "← Tüm kataloglar",
    magTop: "Katalog",
    magTitle: "Batum Emlak",
    magSub: "Deniz kenarında yeni binalar. Tempo projeleri. Semtler, fiyatlar ve teslim tarihleri.",
    contact: "Telefon, WhatsApp veya Telegram",
    name: "Adınız",
    email: "E-posta (isteğe bağlı)",
    consent: "Talebimin işlenmesi ve benimle iletişim kurulması için kişisel verilerimin işlenmesine onay veriyorum.",
    privacy: "Gizlilik politikası",
    needConsent: "Formu göndermek için kişisel verilerin işlenmesine onay verin.",
    noShare: "Verilerinizi üçüncü kişilerle paylaşmayız",
    sending: "Gönderiliyor...",
    ready: "Teşekkürler! Katalog indiriliyor. İndirme başlamadıysa düğmeye basın.",
    open: "Kataloğu aç",
    langNote: "İngilizce",
    items: {
      novostroyki: { name: "Batum'da yeni projeler", desc: "41 konut projesi: haritada semtler, fiyatlar, teslim tarihleri.", meta: "40 sayfa · 17,4 MB" },
      tempo: { name: "Batum'da Tempo", desc: "Queen's Residence, Serenade ve Sensa: daire planları, fiyatlar, teslim tarihleri.", meta: "28 sayfa · 9,9 MB" },
    },
  },
  ka: {
    title: "ობიექტების საავტორო კატალოგები",
    subtitle: "აირჩიეთ და ჩამოტვირთეთ PDF კატალოგი ბათუმის საუკეთესო ახალი კორპუსებით.",
    button: "კატალოგის ჩამოტვირთვა",
    choose: "აირჩიეთ კატალოგი",
    close: "დახურვა",
    back: "← ყველა კატალოგი",
    magTop: "კატალოგი",
    magTitle: "ბათუმის უძრავი ქონება",
    magSub: "ახალი კორპუსები ზღვასთან. Tempo-ს პროექტები. უბნები, ფასები და ჩაბარების ვადები.",
    contact: "ტელეფონი, WhatsApp ან Telegram",
    name: "სახელი",
    email: "ელფოსტა (არასავალდებულო)",
    consent: "ვეთანხმები ჩემი პერსონალური მონაცემების დამუშავებას განაცხადის დასამუშავებლად და ჩემთან დასაკავშირებლად.",
    privacy: "კონფიდენციალურობის პოლიტიკა",
    needConsent: "ფორმის გასაგზავნად მონიშნეთ თანხმობა პერსონალური მონაცემების დამუშავებაზე.",
    noShare: "მონაცემებს მესამე პირებს არ გადავცემთ",
    sending: "იგზავნება...",
    ready: "გმადლობთ! კატალოგი იტვირთება. თუ ჩამოტვირთვა არ დაიწყო, დააჭირეთ ღილაკს.",
    open: "კატალოგის გახსნა",
    langNote: "",
    items: {
      novostroyki: { name: "ბათუმის ახალი კორპუსები", desc: "41 საცხოვრებელი კომპლექსი: უბნები რუკაზე, ფასები, ჩაბარების ვადები.", meta: "40 გვერდი · 17,7 MB" },
      tempo: { name: "Tempo ბათუმში", desc: "Queen's Residence, Serenade და Sensa: გეგმარებები, ფასები, ჩაბარების ვადები.", meta: "28 გვერდი · 10,3 MB" },
    },
  },
  he: {
    title: "קטלוגי נכסים בעריכתנו",
    subtitle: "בחרו והורידו קטלוג PDF עם הפרויקטים החדשים הטובים ביותר בבטומי.",
    button: "הורדת קטלוג",
    choose: "בחרו קטלוג",
    close: "סגירה",
    back: "→ כל הקטלוגים",
    magTop: "קטלוג",
    magTitle: "נדל\"ן בבטומי",
    magSub: "בניינים חדשים ליד הים. פרויקטים של Tempo. שכונות, מחירים ומועדי מסירה.",
    contact: "טלפון, WhatsApp או Telegram",
    name: "שם",
    email: "אימייל (לא חובה)",
    consent: "אני מסכים/ה לעיבוד המידע האישי שלי לצורך טיפול בפנייה ויצירת קשר.",
    privacy: "מדיניות פרטיות",
    needConsent: "כדי לשלוח את הטופס, סמנו את ההסכמה לעיבוד מידע אישי.",
    noShare: "איננו מעבירים מידע לצד שלישי",
    sending: "שולחים...",
    ready: "תודה! הקטלוג יורד. אם ההורדה לא התחילה, לחצו על הכפתור.",
    open: "פתיחת הקטלוג",
    langNote: "באנגלית",
    items: {
      novostroyki: { name: "פרויקטים חדשים בבטומי", desc: "41 מתחמי מגורים: שכונות על המפה, מחירים, מועדי מסירה.", meta: "40 עמודים · 17.4 MB" },
      tempo: { name: "Tempo בבטומי", desc: "Queen's Residence, Serenade ו-Sensa: תוכניות דירה, מחירים, מועדי מסירה.", meta: "28 עמודים · 9.9 MB" },
    },
  },
};
