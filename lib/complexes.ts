// Жилые комплексы Батуми: страницы /en/zhk/<slug> и /ru/zhk/<slug> под поиск и рекламу по названиям ЖК.
// aboutRu - пересказ about по-русски, без новых фактов. В текстах - лишь факты, подтверждённые источниками (ноябрь 2026).
export interface Complex {
  slug: string;
  name: string;
  about: string;
  aboutRu: string;
}

export const complexes: Complex[] = [
  {
    slug: "orbi-city",
    name: "Orbi City",
    about:
      "Orbi City is a multi-tower complex in Batumi developed by Orbi Group. It stands at 7 Sherif Khimshiashvili Street in the Khimshiashvili district, close to the sea. The complex combines apartments and hotel-format units with a shopping mall, and its first towers were completed in 2019.",
    aboutRu:
      "Orbi City - многобашенный комплекс в Батуми от застройщика Orbi Group. Стоит на улице Шерифа Химшиашвили, 7, в районе Химшиашвили, рядом с морем. В комплексе есть квартиры и номера гостиничного формата, а также торговый центр. Первые башни сдали в 2019 году.",
  },
  {
    slug: "bagrationi-residence",
    name: "Bagrationi Residence",
    about:
      "Bagrationi Residence is a 32-floor residential building at 131 Petre Bagrationi Street in Batumi, about 1 km from the sea. The building is completed and has a rooftop swimming pool, a terrace and underground parking.",
    aboutRu:
      "Bagrationi Residence - 32-этажный жилой дом на улице Петре Багратиони, 131, примерно в 1 км от моря. Дом сдан, на крыше есть бассейн и терраса, внизу - подземный паркинг.",
  },
  {
    slug: "orbi-plaza",
    name: "Orbi Plaza",
    about:
      "Orbi Plaza is a 22-floor apartment building in Batumi developed by Orbi Group and completed in 2015. It stands at 4 Iusup Kobaladze Street in the Khimshiashvili district, with only Sherif Khimshiashvili Street between it and the sea. The building is designed in a hotel style and has underground parking.",
    aboutRu:
      "Orbi Plaza - 22-этажный жилой дом от Orbi Group, сдан в 2015 году. Адрес - улица Юсупа Кобаладзе, 4, район Химшиашвили; от моря дом отделяет только улица Шерифа Химшиашвили. Здание в гостиничном стиле, есть подземный паркинг.",
  },
  {
    slug: "le-port",
    name: "Le Port",
    about:
      "Le Port is an apart-hotel with 45 apartments at 30 Gogebashvili Street in central Batumi, near the port. It was developed by Redix Group. The building has a restaurant, a bar and an event hall.",
    aboutRu:
      "Le Port - апарт-отель на 45 квартир на улице Гогебашвили, 30, в центре Батуми, рядом с портом. Застройщик - Redix Group. В здании есть ресторан, бар и зал для мероприятий.",
  },
  {
    slug: "citron-residence",
    name: "Citron Residence",
    about:
      "Citron Residence is a residential complex in Batumi developed by Citron Group. It is located at 49 Grigol Eliava Street in the Airport district, close to the sea. The building has about 15 floors and is listed with a swimming pool and underground parking.",
    aboutRu:
      "Citron Residence - жилой комплекс от Citron Group на улице Григола Элиава, 49, в районе Аэропорта, недалеко от моря. В доме около 15 этажей, в описаниях указаны бассейн и подземный паркинг.",
  },
  {
    slug: "black-sea-towers",
    name: "Black Sea Towers",
    about:
      "Black Sea Towers is a residential complex of two high-rise towers at 16 Zhiuli Shartava Street in Batumi, developed by Real Palace. Facilities listed for residents include a swimming pool, a fitness and spa center and a children's playground.",
    aboutRu:
      "Black Sea Towers - жилой комплекс из двух высотных башен на улице Жиули Шартава, 16, застройщик Real Palace. Для жителей заявлены бассейн, фитнес и спа-центр, детская площадка.",
  },
  {
    slug: "sunrise-residence",
    name: "Sunrise Residence",
    about:
      "Sunrise Residence is a residential complex in Batumi with apartments in an aparthotel format.",
    aboutRu:
      "Sunrise Residence - жилой комплекс в Батуми с квартирами в формате апарт-отеля.",
  },
];
