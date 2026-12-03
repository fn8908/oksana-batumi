// Раздел "Авторские каталоги объектов" (03.12.2026): тексты на 6 языков и файлы в public/katalogi/.
// Каталоги есть на русском, английском и грузинском: ka - грузинский, ru - русский, остальные языки - английский.
import type { Lang } from "@/lib/i18n";

export const KATALOGI = [
  { id: "novostroyki", base: "novostroyki-batumi", bg: "/katalogi/mag-novostroyki.jpg" },
  { id: "vnzh", base: "vnzh-batumi", bg: "/katalogi/mag-vnzh.jpg" },
  { id: "gotovye", base: "gotovye-batumi", bg: "/katalogi/mag-gotovye.jpg" },
  { id: "do70", base: "do70-batumi", bg: "/katalogi/mag-do70.jpg" },
  { id: "dohod", base: "dohod-batumi", bg: "/katalogi/mag-dohod.jpg" },
  { id: "villy", base: "villy-adjara", bg: "/katalogi/mag-villy.jpg" },
  { id: "tempo", base: "tempo-batumi", bg: "/katalogi/mag-tempo.jpg" },
  { id: "next", base: "next-batumi", bg: "/katalogi/mag-next.jpg" },
  { id: "alliance", base: "alliance-batumi", bg: "/katalogi/mag-alliance.jpg" },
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

// страниц и мегабайт в файле каждого языка (обновлять вместе с PDF)
const META: Record<KatId, { pages: number; mb: Record<"ru" | "ka" | "en", number> }> = {
  novostroyki: { pages: 40, mb: { ru: 17.5, en: 17.4, ka: 17.7 } },
  vnzh: { pages: 21, mb: { ru: 6.2, en: 6.0, ka: 6.4 } },
  gotovye: { pages: 24, mb: { ru: 8.0, en: 7.8, ka: 8.2 } },
  do70: { pages: 20, mb: { ru: 7.5, en: 7.3, ka: 7.6 } },
  dohod: { pages: 20, mb: { ru: 5.4, en: 5.2, ka: 5.5 } },
  villy: { pages: 22, mb: { ru: 5.5, en: 5.3, ka: 5.7 } },
  tempo: { pages: 28, mb: { ru: 10.0, en: 9.9, ka: 10.3 } },
  next: { pages: 27, mb: { ru: 9.6, en: 9.5, ka: 9.9 } },
  alliance: { pages: 22, mb: { ru: 6.2, en: 6.0, ka: 6.5 } },
};
export function metaFor(id: KatId, lang: Lang): string {
  const m = META[id], l = katLang(lang), t = KAT_TEXT[lang];
  const mb = String(m.mb[l]).replace(".", [ "en", "he"].includes(lang) ? "." : ",");
  return `${m.pages} ${t.pagesWord} · ${mb} ${t.mbWord}`;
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
  pagesWord: string;
  mbWord: string;
  items: Record<KatId, { name: string; desc: string }>;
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
    pagesWord: "стр.",
    mbWord: "МБ",
    items: {
      novostroyki: { name: "Новостройки Батуми", desc: "41 жилой комплекс: районы на карте, цены, сроки сдачи." },
      tempo: { name: "Tempo в Батуми", desc: "Queen's Residence, Serenade и Sensa: планировки, цены, сроки сдачи." },
      vnzh: { name: "Квартиры для ВНЖ", desc: "Как получить вид на жительство через покупку и где купить квартиру от 150 000 $." },
      gotovye: { name: "Готовые квартиры", desc: "Наши 10 готовых объектов и сданные комплексы: можно заехать сразу." },
      do70: { name: "Квартиры до 70 000 $", desc: "Студии и небольшие квартиры у моря, рассрочка от застройщика." },
      dohod: { name: "Апартаменты под сдачу", desc: "Номера и апартаменты с управлением отеля: как устроены доход и налоги." },
      villy: { name: "Виллы и дома", desc: "Виллы у моря и в горах Аджарии: Гонио, Зелёный мыс, Чакви." },
      next: { name: "Next Group в Батуми", desc: "8 проектов застройщика: цены, рассрочка, сроки сдачи." },
      alliance: { name: "Alliance Group в Батуми", desc: "Centropolis, Privilege, Palace: апартаменты в башнях с отелями." },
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
    pagesWord: "pages",
    mbWord: "MB",
    items: {
      novostroyki: { name: "New developments in Batumi", desc: "41 residential complexes: districts on the map, prices, completion dates." },
      tempo: { name: "Tempo in Batumi", desc: "Queen's Residence, Serenade and Sensa: layouts, prices, completion dates." },
      vnzh: { name: "Apartments for a residence permit", desc: "How to get a residence permit by buying property, and apartments from 150 000 $." },
      gotovye: { name: "Ready-to-move-in apartments", desc: "Our 10 finished homes and completed complexes: move in right away." },
      do70: { name: "Apartments under 70 000 $", desc: "Studios and small apartments by the sea, developer installments." },
      dohod: { name: "Apartments for rental income", desc: "Hotel-managed rooms and apartments: how income and taxes work." },
      villy: { name: "Villas and houses", desc: "Villas by the sea and in the mountains of Adjara: Gonio, Green Cape, Chakvi." },
      next: { name: "Next Group in Batumi", desc: "8 developer projects: prices, installments, completion dates." },
      alliance: { name: "Alliance Group in Batumi", desc: "Centropolis, Privilege, Palace: apartments in hotel towers." },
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
    pagesWord: "стор.",
    mbWord: "МБ",
    items: {
      novostroyki: { name: "Новобудови Батумі", desc: "41 житловий комплекс: райони на мапі, ціни, терміни здачі." },
      tempo: { name: "Tempo у Батумі", desc: "Queen's Residence, Serenade і Sensa: планування, ціни, терміни здачі." },
      vnzh: { name: "Квартири для посвідки на проживання", desc: "Як отримати посвідку через купівлю та де купити квартиру від 150 000 $." },
      gotovye: { name: "Готові квартири", desc: "Наші 10 готових об'єктів і здані комплекси: можна заїхати одразу." },
      do70: { name: "Квартири до 70 000 $", desc: "Студії та невеликі квартири біля моря, розстрочка від забудовника." },
      dohod: { name: "Апартаменти під оренду", desc: "Номери й апартаменти з управлінням готелю: як влаштовані дохід і податки." },
      villy: { name: "Вілли та будинки", desc: "Вілли біля моря та в горах Аджарії: Гоніо, Зелений мис, Чакві." },
      next: { name: "Next Group у Батумі", desc: "8 проєктів забудовника: ціни, розстрочка, терміни здачі." },
      alliance: { name: "Alliance Group у Батумі", desc: "Centropolis, Privilege, Palace: апартаменти у вежах з готелями." },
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
    pagesWord: "sayfa",
    mbWord: "MB",
    items: {
      novostroyki: { name: "Batum'da yeni projeler", desc: "41 konut projesi: haritada semtler, fiyatlar, teslim tarihleri." },
      tempo: { name: "Batum'da Tempo", desc: "Queen's Residence, Serenade ve Sensa: daire planları, fiyatlar, teslim tarihleri." },
      vnzh: { name: "Oturma izni için daireler", desc: "Mülk alarak oturma izni nasıl alınır ve 150 000 $ üzeri daireler." },
      gotovye: { name: "Hazır daireler", desc: "Hazır 10 dairemiz ve teslim edilmiş projeler: hemen taşınabilirsiniz." },
      do70: { name: "70 000 $'a kadar daireler", desc: "Deniz kenarında stüdyolar ve küçük daireler, müteahhitten taksit." },
      dohod: { name: "Kira geliri için daireler", desc: "Otel yönetimli odalar ve daireler: gelir ve vergiler nasıl işler." },
      villy: { name: "Villalar ve evler", desc: "Acara'da deniz kenarında ve dağlarda villalar: Gonio, Yeşil Burun, Çakvi." },
      next: { name: "Batum'da Next Group", desc: "Müteahhidin 8 projesi: fiyatlar, taksit, teslim tarihleri." },
      alliance: { name: "Batum'da Alliance Group", desc: "Centropolis, Privilege, Palace: otel kulelerinde daireler." },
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
    pagesWord: "გვერდი",
    mbWord: "MB",
    items: {
      novostroyki: { name: "ბათუმის ახალი კორპუსები", desc: "41 საცხოვრებელი კომპლექსი: უბნები რუკაზე, ფასები, ჩაბარების ვადები." },
      tempo: { name: "Tempo ბათუმში", desc: "Queen's Residence, Serenade და Sensa: გეგმარებები, ფასები, ჩაბარების ვადები." },
      vnzh: { name: "ბინები ბინადრობის ნებართვისთვის", desc: "როგორ მიიღოთ ბინადრობის ნებართვა უძრავი ქონების ყიდვით და ბინები 150 000 $-დან." },
      gotovye: { name: "მზა ბინები", desc: "ჩვენი 10 მზა ობიექტი და ჩაბარებული კომპლექსები: შესახლება მაშინვე." },
      do70: { name: "ბინები 70 000 $-მდე", desc: "სტუდიოები და პატარა ბინები ზღვასთან, დეველოპერის განვადებით." },
      dohod: { name: "აპარტამენტები გასაქირავებლად", desc: "სასტუმროს მართვის ნომრები და აპარტამენტები: შემოსავალი და გადასახადები." },
      villy: { name: "ვილები და სახლები", desc: "ვილები ზღვასთან და აჭარის მთებში: გონიო, მწვანე კონცხი, ჩაქვი." },
      next: { name: "Next Group ბათუმში", desc: "დეველოპერის 8 პროექტი: ფასები, განვადება, ჩაბარების ვადები." },
      alliance: { name: "Alliance Group ბათუმში", desc: "Centropolis, Privilege, Palace: აპარტამენტები სასტუმროს კოშკებში." },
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
    pagesWord: "עמודים",
    mbWord: "MB",
    items: {
      novostroyki: { name: "פרויקטים חדשים בבטומי", desc: "41 מתחמי מגורים: שכונות על המפה, מחירים, מועדי מסירה." },
      tempo: { name: "Tempo בבטומי", desc: "Queen's Residence, Serenade ו-Sensa: תוכניות דירה, מחירים, מועדי מסירה." },
      vnzh: { name: "דירות לאשרת שהייה", desc: "איך מקבלים אשרת שהייה ברכישת נכס, ודירות מ-150 000 $." },
      gotovye: { name: "דירות מוכנות", desc: "10 הדירות המוכנות שלנו ומתחמים שנמסרו: נכנסים מיד." },
      do70: { name: "דירות עד 70 000 $", desc: "סטודיו ודירות קטנות ליד הים, בתשלומים מהיזם." },
      dohod: { name: "דירות להשקעה בהשכרה", desc: "חדרים ודירות בניהול מלון: איך עובדים ההכנסה והמסים." },
      villy: { name: "וילות ובתים", desc: "וילות ליד הים ובהרי אג'ריה: גוניו, הכף הירוק, צ'אקווי." },
      next: { name: "Next Group בבטומי", desc: "8 פרויקטים של היזם: מחירים, תשלומים, מועדי מסירה." },
      alliance: { name: "Alliance Group בבטומי", desc: "Centropolis, Privilege, Palace: דירות במגדלי מלון." },
    },
  },
};
