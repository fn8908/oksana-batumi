// Разделы "Услуги", "О компании", "Отзывы", "Контакты", "Карта сайта" и рубрики статей.
// Здесь только названия и подписи (без чтения файлов) - этот файл подключают и подвал, и страницы.
export const SECTION_LANGS = ["ru", "en", "ka"] as const;
export type SectionLang = (typeof SECTION_LANGS)[number];
export const isSectionLang = (lang: string): lang is SectionLang => SECTION_LANGS.includes(lang as SectionLang);

type L = Record<SectionLang, string>;

// Услуги: /<lang>/uslugi/<slug>, текст в content/uslugi/<slug>.<lang>.md
export const USLUGI: { slug: string; label: L; calc?: "rassrochka" | "ipoteka" }[] = [
  { slug: "sdelka-pod-klyuch", label: { ru: "Сделка под ключ и проверка документов", en: "Turnkey purchase and document check", ka: "გარიგება სრული თანხლებით და საბუთების შემოწმება" } },
  { slug: "rassrochka", calc: "rassrochka", label: { ru: "Рассрочка от застройщиков", en: "Developer installment plans", ka: "განვადება დეველოპერებისგან" } },
  { slug: "ipoteka", calc: "ipoteka", label: { ru: "Ипотека для иностранцев", en: "Mortgage for foreigners", ka: "იპოთეკა უცხოელებისთვის" } },
  { slug: "investicii", label: { ru: "Инвестиционные консультации", en: "Investment advice", ka: "საინვესტიციო კონსულტაცია" } },
  { slug: "akcii-zastroyshchikov", label: { ru: "Акции и скидки застройщиков", en: "Developer discounts and offers", ka: "დეველოპერების აქციები და ფასდაკლებები" } },
];

// Рубрики статей: /<lang>/stati/rubrika/<slug>
export const CATEGORIES: { slug: string; label: L }[] = [
  { slug: "novosti", label: { ru: "Новости", en: "News", ka: "სიახლეები" } },
  { slug: "polezno", label: { ru: "Полезное", en: "Guides", ka: "სასარგებლო" } },
  { slug: "blog", label: { ru: "Блог", en: "Blog", ka: "ბლოგი" } },
  { slug: "o-batumi", label: { ru: "О городе Батуми", en: "About Batumi", ka: "ბათუმის შესახებ" } },
];

// Страницы-справки: /<lang>/<slug>, текст в content/info/<slug>.<lang>.md
export const INFO: { slug: string; label: L }[] = [
  { slug: "o-kompanii", label: { ru: "О компании", en: "About us", ka: "ჩვენ შესახებ" } },
  { slug: "otzyvy", label: { ru: "Отзывы", en: "Reviews", ka: "შეფასებები" } },
  { slug: "kontakty", label: { ru: "Контакты", en: "Contacts", ka: "კონტაქტი" } },
];

export const SECTION_T: Record<SectionLang, {
  uslugi: string;
  uslugiFooter: string;
  info: string;
  catalog: string;
  articles: string;
  allArticles: string;
  sitemap: string;
  writeUs: string;
  updated: string;
  author: string;
  faq: string;
  steps: string;
  otherServices: string;
  more: string;
  ask: string;
  askText: string;
  askMsg: string;
  listings: string;
  allSale: string;
  subject: string;
  backToArticles: string;
  otherArticles: string;
  articleCta: string;
  articleCtaText: string;
  channel: string;
  selections: string;
  complexes: string;
  moving: string;
  owners: string;
  home: string;
}> = {
  ru: {
    uslugi: "Услуги",
    uslugiFooter: "Наши услуги",
    info: "Информация",
    catalog: "Каталог недвижимости",
    articles: "Статьи",
    allArticles: "Все статьи",
    sitemap: "Карта сайта",
    writeUs: "Написать нам",
    updated: "Обновлено",
    author: "Автор: команда Batumi Realty, агентство недвижимости в Батуми",
    faq: "Частые вопросы",
    steps: "Как это проходит",
    otherServices: "Другие услуги",
    more: "Подробнее",
    ask: "Обсудим вашу задачу?",
    askText: "Напишите бюджет и цель покупки - пришлём варианты и ответим на вопросы. Показываем объекты лично и по видеосвязи.",
    askMsg: "Здравствуйте! Интересует услуга: ",
    listings: "Объекты на продажу",
    allSale: "Все объекты на продажу",
    subject: "Заявка: услуга",
    backToArticles: "← Все статьи",
    otherArticles: "Другие статьи",
    articleCta: "Нужна помощь с покупкой или арендой в Батуми?",
    articleCtaText: "Напишите нам - подберём варианты под ваш бюджет, проверим документы и проведём сделку.",
    channel: "Все объекты - в Telegram-канале",
    selections: "Подборки",
    complexes: "Жилые комплексы",
    moving: "Переезд в Грузию",
    owners: "Владельцам",
    home: "Главная",
  },
  en: {
    uslugi: "Services",
    uslugiFooter: "Our services",
    info: "Information",
    catalog: "Property catalogue",
    articles: "Articles",
    allArticles: "All articles",
    sitemap: "Sitemap",
    writeUs: "Message us",
    updated: "Updated",
    author: "Author: the Batumi Realty team, a real estate agency in Batumi",
    faq: "Frequently asked questions",
    steps: "How it works",
    otherServices: "Other services",
    more: "Learn more",
    ask: "Shall we discuss your case?",
    askText: "Tell us your budget and the purpose of the purchase - we will send options and answer your questions. Viewings in person or by video call.",
    askMsg: "Hello! I am interested in the service: ",
    listings: "Properties for sale",
    allSale: "All properties for sale",
    subject: "Заявка: услуга",
    backToArticles: "← All articles",
    otherArticles: "More articles",
    articleCta: "Need help buying or renting in Batumi?",
    articleCtaText: "Message us - we will find options for your budget, check the documents and handle the deal.",
    channel: "All listings in our Telegram channel",
    selections: "Selections",
    complexes: "Residential complexes",
    moving: "Moving to Georgia",
    owners: "For owners",
    home: "Home",
  },
  ka: {
    uslugi: "სერვისები",
    uslugiFooter: "ჩვენი სერვისები",
    info: "ინფორმაცია",
    catalog: "უძრავი ქონების კატალოგი",
    articles: "სტატიები",
    allArticles: "ყველა სტატია",
    sitemap: "საიტის რუკა",
    writeUs: "მოგვწერეთ",
    updated: "განახლდა",
    author: "ავტორი: Batumi Realty-ის გუნდი, უძრავი ქონების სააგენტო ბათუმში",
    faq: "ხშირად დასმული კითხვები",
    steps: "როგორ მიმდინარეობს",
    otherServices: "სხვა სერვისები",
    more: "დაწვრილებით",
    ask: "განვიხილოთ თქვენი ამოცანა?",
    askText: "მოგვწერეთ ბიუჯეტი და შეძენის მიზანი - გამოგიგზავნით ვარიანტებს და გიპასუხებთ კითხვებზე. ობიექტებს გაჩვენებთ ადგილზე ან ვიდეოზარით.",
    askMsg: "გამარჯობა! მაინტერესებს სერვისი: ",
    listings: "გასაყიდი ობიექტები",
    allSale: "ყველა გასაყიდი ობიექტი",
    subject: "Заявка: услуга",
    backToArticles: "← ყველა სტატია",
    otherArticles: "სხვა სტატიები",
    articleCta: "გჭირდებათ დახმარება ბათუმში ყიდვაში ან ქირაობაში?",
    articleCtaText: "მოგვწერეთ - შეგირჩევთ ვარიანტებს თქვენი ბიუჯეტით, შევამოწმებთ საბუთებს და ჩავატარებთ გარიგებას.",
    channel: "ყველა ობიექტი - Telegram-არხში",
    selections: "შერჩევები",
    complexes: "საცხოვრებელი კომპლექსები",
    moving: "საქართველოში გადასვლა",
    owners: "მფლობელებს",
    home: "მთავარი",
  },
};
