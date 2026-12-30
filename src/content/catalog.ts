import type { ImageKey } from "./products";

export type CatalogCategory = "Stavby" | "Exteriér" | "Interiér";

export type CatalogIcon =
  | "warehouse"
  | "house"
  | "blinds"
  | "layers"
  | "panels"
  | "boards"
  | "fence"
  | "shield"
  | "rail"
  | "gate"
  | "frame"
  | "ceiling"
  | "floor";

export type CatalogProduct = {
  id: string;
  title: string;
  description: string;
  category: CatalogCategory;
  buildingType: string;
  icon: CatalogIcon;
  ctaLabel: string;
  /** Volitelná fotka. Dokud chybí, karta ukáže zlatou ikonu. */
  image?: ImageKey;
  imageAlt?: string;
};

export function catalogInquiryHref(buildingType: string): string {
  return `/?typ=${encodeURIComponent(buildingType)}#poptavka`;
}

export const catalogProducts: CatalogProduct[] = [
  {
    id: "garaz-60",
    title: "Garáž 60 m²",
    description:
      "Garáž o ploše 60 m² vytvoří praktické zázemí u domu nebo chaty pro auto i uložení vybavení. Navrhneme ji podle vašeho pozemku a potřeb.",
    category: "Stavby",
    buildingType: "Garáž 60 m²",
    icon: "warehouse",
    ctaLabel: "Poptat garáž",
  },
  {
    id: "strechy",
    title: "Střechy",
    description:
      "Opravy střech, výměna krytiny a další úpravy střech domů, chat i garáží. Řešení přizpůsobíme stavu konstrukce a vzhledu vaší stavby.",
    category: "Exteriér",
    buildingType: "Střechy",
    icon: "house",
    ctaLabel: "Poptat střechy",
  },
  {
    id: "markyzy-stineni",
    title: "Markýzy a stínění",
    description:
      "Markýzy a stínění pro terasu, pergolu nebo okna. Stín tam, kde ho potřebujete, v provedení podle místa a stavby.",
    category: "Exteriér",
    buildingType: "Markýzy a stínění",
    icon: "blinds",
    ctaLabel: "Poptat markýzy a stínění",
  },
  {
    id: "sendvicove-panely",
    title: "Sendvičové panely PUR a PIR",
    description:
      "Sendvičové panely PUR a PIR o šířce cca 100 cm, s oboustranným plechem. Hodí se na střechy i na fasády, podle typu stavby a požadovaného provedení.",
    category: "Exteriér",
    buildingType: "Sendvičové panely PUR a PIR",
    icon: "layers",
    ctaLabel: "Poptat sendvičové panely",
  },
  {
    id: "drevene-fasady",
    title: "Dřevěné fasády a obklady",
    description:
      "Dřevěná fasáda a obklad pro chatu, dům i dřevostavbu. Vzhled a skladbu navrhneme podle stavby a podle toho, jak má působit zvenku.",
    category: "Exteriér",
    buildingType: "Dřevěné fasády a obklady",
    icon: "panels",
    ctaLabel: "Poptat dřevěné fasády",
  },
  {
    id: "terasova-prkna",
    title: "Terasová prkna",
    description:
      "Terasová prkna pro terasu u domu, chaty i kolem bazénu. Výběr a skladba podle místa, napojení na dům a zahradu.",
    category: "Exteriér",
    buildingType: "Terasová prkna",
    icon: "boards",
    ctaLabel: "Poptat terasová prkna",
  },
  {
    id: "drevene-ploty",
    title: "Dřevěné ploty a brány",
    description:
      "Dřevěný plot a brána na míru pozemku. Oddělí zahradu, doplní chatu nebo dům a navážou na ostatní dřevěné prvky.",
    category: "Exteriér",
    buildingType: "Dřevěné ploty a brány",
    icon: "fence",
    ctaLabel: "Poptat dřevěné ploty a brány",
  },
  {
    id: "oplechovani",
    title: "Oplechování",
    description:
      "Oplechování střech, říms, parapetů a dalších detailů. Čisté napojení, které stavbu chrání a dokončí její vzhled.",
    category: "Exteriér",
    buildingType: "Oplechování",
    icon: "shield",
    ctaLabel: "Poptat oplechování",
  },
  {
    id: "ocelova-zabradli",
    title: "Ocelová zábradlí",
    description:
      "Ocelové zábradlí ke schodišti, terase nebo balkonu. Jednoduchý kovový prvek navržený podle stavby a místa.",
    category: "Exteriér",
    buildingType: "Ocelová zábradlí",
    icon: "rail",
    ctaLabel: "Poptat ocelová zábradlí",
  },
  {
    id: "brany-vrata",
    title: "Brány a vrata",
    description:
      "Kovové brány a vrata k pozemku, garáži nebo dvoru. Provedení podle otvoru, plotu a způsobu užívání.",
    category: "Exteriér",
    buildingType: "Brány a vrata",
    icon: "gate",
    ctaLabel: "Poptat brány a vrata",
  },
  {
    id: "kovove-konstrukce-pergol",
    title: "Kovové konstrukce na pergoly",
    description:
      "Kovová konstrukce pergoly k domu, chatě nebo terase. Nosný základ pergoly navržený podle rozměru a místa.",
    category: "Exteriér",
    buildingType: "Kovové konstrukce na pergoly",
    icon: "frame",
    ctaLabel: "Poptat kovovou konstrukci pergoly",
  },
  {
    id: "drevene-stropy",
    title: "Dřevěné stropy",
    description:
      "Dřevěný strop, který dá interiéru teplo a charakter. Pohledové dřevo navržené podle místnosti, k chatě, domu i dřevostavbě.",
    category: "Interiér",
    buildingType: "Dřevěné stropy",
    icon: "ceiling",
    ctaLabel: "Poptat dřevěné stropy",
  },
  {
    id: "drevene-podlahy",
    title: "Dřevěné podlahy",
    description:
      "Dřevěná podlaha na míru místnosti. Přírodní povrch, který naváže na strop, obklad nebo nábytek.",
    category: "Interiér",
    buildingType: "Dřevěné podlahy",
    icon: "floor",
    ctaLabel: "Poptat dřevěné podlahy",
  },
];

export function catalogByCategory(category: CatalogCategory): CatalogProduct[] {
  return catalogProducts.filter((product) => product.category === category);
}
