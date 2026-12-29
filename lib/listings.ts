// Тексты объектов - в messages/*.json, раздел "listings.<slug>"
// Фото - в public/obekty/<slug>/1.jpg ... <photos>.jpg
export interface Listing {
  slug:
    | "inasaridze-7-80"
    | "inasaridze-7-82"
    | "shartava-32"
    | "villa-gonio"
    | "villa-gonio-2"
    | "zgvispiri-1"
    | "lortkipanidze-6a"
    | "gorgasali-163"
    | "gorgasali-158"
    | "lortkipanidze-24"
    | "bi-residence-studio"
    | "chavchavadze-93"
    | "ahvlediani-14"
    | "gorgiladze-98"
    | "black-sea-line-30"
    | "black-sea-line-40"
    | "black-sea-line-40-9"
    | "orbi-city-33"
    | "gorgasali-158-arenda"
    | "abashidze-60"
    | "eliava-41a"
    | "eliava-49"
    | "zgvispiri-1-karkas"
    | "tadzari-18"
    | "zgvispiri-4"
    | "griboedova-43-59"
    | "lortkipanidze-24a-67-1"
    | "lortkipanidze-24a-67-2"
    | "abashidze-65-48"
    | "black-sea-line-30-rent"
    | "lortkipanidze-30-66"
    | "zgvispiri-1-113"
    | "khalvashi-26"
    | "ande-tower-2-arenda";
  deal: "sale" | "rent";
  price: string; // пусто - цена по запросу
  oldPrice?: string;
  priceNum: number;
  area: number;
  videoId?: string; // ролик на русском канале; нет - на странице вместо видео главное фото
  videoIdEn?: string; // ролик на английском канале
  photos: number;
  kind?: "studio" | "villa"; // нет - квартира; для меню и страниц /prodazha/<вид>
}

export const listings: Listing[] = [
  { slug: "inasaridze-7-80", deal: "sale", price: "$180\u00a0000", oldPrice: "$195\u00a0000", priceNum: 180000, area: 80, videoId: "74ibjtRqoYA", videoIdEn: "H5XSmVGARaE", photos: 9 },
  { slug: "inasaridze-7-82", deal: "sale", price: "$205\u00a0000", priceNum: 205000, area: 82, videoId: "cDvGC8c9kgM", videoIdEn: "H94HBgX6gro", photos: 9 },
  { slug: "villa-gonio", deal: "sale", price: "$299\u00a0000", priceNum: 299000, area: 190, videoId: "e-GLP2Iyjag", videoIdEn: "iwni3Cs8PzU", photos: 8, kind: "villa" },
  { slug: "villa-gonio-2", deal: "sale", price: "$310\u00a0000", priceNum: 310000, area: 190, videoId: "OtqLPF56joA", videoIdEn: "f0fqnNhNuAo", photos: 18, kind: "villa" },
  { slug: "shartava-32", deal: "sale", price: "$82\u00a0000", priceNum: 82000, area: 37, videoId: "wxkpyJpioUg", videoIdEn: "ItuNXPxKTVY", photos: 7 },
  { slug: "zgvispiri-1", deal: "sale", price: "$108\u00a0000", priceNum: 108000, area: 50, photos: 11 },
  { slug: "lortkipanidze-6a", deal: "sale", price: "$60\u00a0000", priceNum: 60000, area: 33.5, photos: 9 },
  { slug: "gorgasali-158", deal: "sale", price: "$110\u00a0000", priceNum: 110000, area: 42, videoId: "sRua_HfhRhs", photos: 6 },
  { slug: "lortkipanidze-24", deal: "sale", price: "$49\u00a0000", priceNum: 49000, area: 29, videoId: "RLc0fYAsbzA", videoIdEn: "sWc3S5wV-vU", photos: 9, kind: "studio" },
  { slug: "chavchavadze-93", deal: "sale", price: "$310\u00a0000", priceNum: 310000, area: 180, videoId: "7f0SEomiIVo", videoIdEn: "LTSk_DI3q0o", photos: 10 },
  { slug: "black-sea-line-30", deal: "sale", price: "$64\u00a0100", priceNum: 64100, area: 30, videoId: "5xJk0PKYr_0", videoIdEn: "ieAOBTOe-S4", photos: 12, kind: "studio" },
  { slug: "black-sea-line-40", deal: "sale", price: "$84\u00a0000", priceNum: 84000, area: 36.8, videoId: "7WkNCWl6vsw", videoIdEn: "lVwmIG4fu5A", photos: 10 },
  { slug: "black-sea-line-40-9", deal: "sale", price: "$61\u00a0950", priceNum: 61950, area: 40, photos: 7 },
  { slug: "orbi-city-33", deal: "sale", price: "$53\u00a0550", priceNum: 53550, area: 33, videoId: "OMH6feM3O44", videoIdEn: "JcCdjFjRi2I", photos: 10, kind: "studio" },
  { slug: "abashidze-60", deal: "sale", price: "$131\u00a0250", priceNum: 131250, area: 71, videoId: "z9MLsNE8cg4", videoIdEn: "4ntEraFjrz4", photos: 12 },
  { slug: "eliava-41a", deal: "sale", price: "$91\u00a0350", priceNum: 91350, area: 60, videoId: "A9o7eAHKcsk", videoIdEn: "r2LPWTHivp0", photos: 11 },
  { slug: "eliava-49", deal: "sale", price: "$108\u00a0150", priceNum: 108150, area: 86, videoId: "a3bi20MGj08", videoIdEn: "_DLTMNKVPfk", photos: 10 },
  { slug: "zgvispiri-1-karkas", deal: "sale", price: "$74\u00a0550", priceNum: 74550, area: 50, videoId: "WtkW5jBxXqU", videoIdEn: "4Je8yzKRs9A", photos: 9 },
  { slug: "tadzari-18", deal: "sale", price: "$132\u00a0300", priceNum: 132300, area: 84, videoId: "2GxbwYN5YWo", videoIdEn: "YWJsNlAQsjg", photos: 8 },
  { slug: "zgvispiri-4", deal: "sale", price: "$100\u00a0800", priceNum: 100800, area: 42, videoId: "dx5W40sQGYw", videoIdEn: "AW7ku4cK9Hk", photos: 12 },
  { slug: "griboedova-43-59", deal: "sale", price: "$141\u00a0750", priceNum: 141750, area: 59, photos: 12 },
  { slug: "lortkipanidze-24a-67-1", deal: "sale", price: "$157\u00a0500", priceNum: 157500, area: 67.5, photos: 9 },
  { slug: "lortkipanidze-24a-67-2", deal: "sale", price: "$157\u00a0500", priceNum: 157500, area: 67.5, photos: 9 },
  { slug: "abashidze-65-48", deal: "sale", price: "$105\u00a0000", priceNum: 105000, area: 48, photos: 7 },
  { slug: "lortkipanidze-30-66", deal: "sale", price: "$92\u00a0400", priceNum: 92400, area: 66, photos: 10 },
  { slug: "zgvispiri-1-113", deal: "sale", price: "$240\u00a0450", priceNum: 240450, area: 113, videoId: "kM0VtP5uNBU", videoIdEn: "auDfLdLTaDs", photos: 10 },
  { slug: "khalvashi-26", deal: "sale", price: "$110\u00a0250", priceNum: 110250, area: 61, videoId: "q3_O5241bYg", videoIdEn: "uH_-9eC849w", photos: 7 },
  { slug: "gorgasali-163", deal: "rent", price: "$1\u00a0600", priceNum: 1600, area: 160, videoId: "j9yXwK26SUU", videoIdEn: "1L72nxQIYU0", photos: 8 },
  { slug: "bi-residence-studio", deal: "rent", price: "$400", priceNum: 400, area: 38, videoId: "hbq9hWvEw0Y", photos: 10, kind: "studio" },
  { slug: "ahvlediani-14", deal: "rent", price: "$1\u00a0470", priceNum: 1470, area: 125, videoId: "eheTHXlbld0", videoIdEn: "YwMRtgm0Jv8", photos: 11 },
  { slug: "gorgiladze-98", deal: "rent", price: "$420", priceNum: 420, area: 30, photos: 13, kind: "studio" },
  { slug: "gorgasali-158-arenda", deal: "rent", price: "$525", priceNum: 525, area: 42, videoId: "FdBozjOI2_I", videoIdEn: "FYZ89hSh-AQ", photos: 6 },
  { slug: "black-sea-line-30-rent", deal: "rent", price: "$315", priceNum: 315, area: 30, photos: 10, kind: "studio" },
  { slug: "ande-tower-2-arenda", deal: "rent", price: "$945", priceNum: 945, area: 67, videoId: "3dAnpJAtN1w", videoIdEn: "A5f1RiyBnug", photos: 9 },
];

// EN, TR, HE смотрят английский ролик, остальные - русский (как кнопка ютуба)
export function videoFor(l: Listing, lang: string): string | undefined {
  return ["en", "tr", "he", "lv", "et", "lt", "pl"].includes(lang) ? l.videoIdEn : l.videoId;
}

// Цена за метр: "$2\u00a0250"
export function perM2(l: Listing): string {
  return "$" + String(Math.round(l.priceNum / l.area)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
