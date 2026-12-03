// Подборки под поисковые запросы: /ru/podborki/<slug> и /en/podborki/<slug>.
// Объекты отбираются автоматически из listings.ts; пустая подборка не публикуется.
import { type Listing, listings } from "@/lib/listings";

export const PODBORKI_LANGS = ["ru", "en"] as const;
export type PodborkaLang = (typeof PODBORKI_LANGS)[number];

interface Text {
  h1: string;
  title: string; // <title>
  intro: string;
  note?: { text: string; link: string; linkText: string };
}

export interface Podborka {
  slug: string;
  filter: (l: Listing) => boolean;
  ru: Text;
  en: Text;
}

const all: Podborka[] = [
  {
    slug: "kvartiry-do-60000",
    filter: (l) => l.deal === "sale" && l.priceNum > 0 && l.priceNum <= 60000,
    ru: {
      h1: "Квартиры в Батуми до 60 000 $",
      title: "Квартиры в Батуми до 60 000 $: купить недорого",
      intro:
        "Студии и небольшие квартиры в Батуми, которые продаются за 60 000 долларов и дешевле. Все объекты мы показываем сами - с фото, адресом и ценой. Нет подходящего - напишите бюджет, пришлём свежие варианты.",
    },
    en: {
      h1: "Apartments in Batumi under $60,000",
      title: "Apartments in Batumi under $60,000 for sale",
      intro:
        "Studios and small apartments in Batumi for sale at $60,000 or less. We show every listing ourselves, with photos, address and price. Nothing fits? Tell us your budget and we will send fresh options.",
    },
  },
  {
    slug: "kvartiry-do-120000",
    filter: (l) => l.deal === "sale" && l.priceNum > 0 && l.priceNum <= 120000,
    ru: {
      h1: "Квартиры в Батуми до 120 000 $",
      title: "Квартиры в Батуми до 120 000 $: продажа",
      intro:
        "Квартиры в Батуми ценой до 120 000 долларов - от студий до квартир 1+1 с отдельной спальней. Цена за метр указана в каждой карточке, так проще сравнивать. Расскажите, что ищете, и мы подберём ещё варианты под ваш бюджет.",
    },
    en: {
      h1: "Apartments in Batumi under $120,000",
      title: "Apartments in Batumi under $120,000 for sale",
      intro:
        "Apartments in Batumi priced up to $120,000 - from studios to one-bedroom flats. Each card shows the price per square meter, so they are easy to compare. Tell us what you are looking for and we will find more options within your budget.",
    },
  },
  {
    slug: "kvartiry-s-vnzh",
    filter: (l) => l.deal === "sale" && l.priceNum > 150000,
    ru: {
      h1: "Недвижимость в Батуми с ВНЖ: от 150 000 $",
      title: "Квартиры в Батуми с ВНЖ: от 150 000 $",
      intro:
        "Квартиры и виллы в Батуми и рядом дороже 150 000 долларов - покупка такой недвижимости даёт право на вид на жительство в Грузии.",
      note: {
        text: "ВНЖ дают, если рыночная стоимость недвижимости больше 150 000 $ по оценке сертифицированного оценщика, а не по цене в договоре.",
        link: "/ru/stati/vnzh-gruzii-pri-pokupke-nedvizhimosti",
        linkText: "Подробно о ВНЖ при покупке",
      },
    },
    en: {
      h1: "Batumi property with a residence permit: from $150,000",
      title: "Batumi property for a residence permit: from $150,000",
      intro:
        "Apartments and villas in and around Batumi priced over $150,000 - buying property like this gives the right to a residence permit in Georgia.",
      note: {
        text: "A residence permit is granted when the market value of the property is over $150,000 according to a certified appraiser, not the contract price.",
        link: "/en/stati/vnzh-gruzii-pri-pokupke-nedvizhimosti",
        linkText: "Read more about the residence permit",
      },
    },
  },
  {
    slug: "studii-i-1-1",
    filter: (l) => l.area <= 50,
    ru: {
      h1: "Студии и квартиры 1+1 в Батуми",
      title: "Студии и квартиры 1+1 в Батуми: продажа и аренда",
      intro:
        "Студии и квартиры с одной спальней площадью до 50 м² - на продажу и в долгосрочную аренду. Подходят, чтобы жить одному или вдвоём, или как первая квартира у моря. У аренды цена указана за месяц.",
    },
    en: {
      h1: "Studios and 1-bedroom apartments in Batumi",
      title: "Studios and 1-bedroom apartments in Batumi: sale and rent",
      intro:
        "Studios and one-bedroom apartments up to 50 m², for sale and for long-term rent. A good fit for one or two people, or as a first home by the sea. Rental prices are per month.",
    },
  },
  {
    slug: "villy-gonio",
    filter: (l) => l.slug.startsWith("villa-gonio"),
    ru: {
      h1: "Виллы и дома в Гонио",
      title: "Виллы и дома в Гонио у Батуми: продажа",
      intro:
        "Виллы в закрытых коттеджных посёлках Гонио, в 15 минутах от центра Батуми. Три этажа, свои спальни с санузлами, террасы с видом на море и горы. Покажем вживую или по видео.",
    },
    en: {
      h1: "Villas and houses in Gonio",
      title: "Villas and houses for sale in Gonio near Batumi",
      intro:
        "Villas in gated cottage communities in Gonio, 15 minutes from central Batumi. Three floors, bedrooms with their own bathrooms, terraces with sea and mountain views. We can show them in person or on video.",
    },
  },
  {
    slug: "dolgosrochnaya-arenda",
    filter: (l) => l.deal === "rent",
    ru: {
      h1: "Долгосрочная аренда квартир в Батуми",
      title: "Долгосрочная аренда квартир в Батуми",
      intro:
        "Квартиры в Батуми в аренду на долгий срок - от 6 месяцев, посуточно не сдаём. Цена указана за месяц, точные условия - в карточке объекта. Не нашли подходящую - напишите, подберём.",
    },
    en: {
      h1: "Long-term apartment rentals in Batumi",
      title: "Long-term apartment rentals in Batumi",
      intro:
        "Apartments in Batumi for long-term rent - from 6 months, no daily rentals. Prices are per month, exact terms are in each listing. Can't find the right one? Message us and we will find it.",
    },
  },
];

export function podborkaListings(p: Podborka): Listing[] {
  return listings.filter(p.filter).sort((a, b) => a.priceNum - b.priceNum);
}

// Только подборки, где есть хотя бы один объект
export const podborki: Podborka[] = all.filter((p) => podborkaListings(p).length > 0);

export const PODBORKI_INDEX = {
  ru: {
    title: "Подборки квартир в Батуми",
    intro: "Квартиры, студии и виллы в Батуми, собранные по цене, площади и типу сделки. Подборки обновляются сами, когда у нас появляется новый объект.",
  },
  en: {
    title: "Batumi property collections",
    intro: "Apartments, studios and villas in Batumi grouped by price, size and deal type. The collections update automatically when we add a new listing.",
  },
};
