import type { ImageKey } from "./products";
import { roofPermitParagraph } from "./assortment";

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
  | "floor"
  | "pergola"
  | "altan"
  | "acoustic"
  | "screws";

export type CatalogProduct = {
  id: string;
  title: string;
  description: string;
  extra?: string;
  category: CatalogCategory;
  buildingType: string;
  icon: CatalogIcon;
  ctaLabel: string;
  href?: string;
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
      "V garáži 60 m² u domu nebo chaty budete mít praktické zázemí pro auto i místo na vybavení. Navrhneme ji podle vašeho pozemku a potřeb.",
    extra: "Při splnění podmínek stavebního zákona lze tuto stavbu postavit bez stavebního povolení.",
    category: "Stavby",
    buildingType: "Garáž 60 m²",
    icon: "warehouse",
    ctaLabel: "Poptat garáž",
    image: "vizGaraz",
    imageAlt: "Ilustrační vizualizace garáže s dřevěným obkladem",
  },
  {
    id: "strechy",
    title: "Střechy",
    description:
      "Opravy střech, výměna krytiny a další úpravy střech domů, chat i garáží. Řešení přizpůsobíme stavu konstrukce a vzhledu vaší stavby.",
    extra: roofPermitParagraph,
    category: "Exteriér",
    buildingType: "Střechy",
    icon: "house",
    ctaLabel: "Poptat střechy",
    href: "/strechy",
    image: "vizStrechy",
    imageAlt: "Ilustrační vizualizace hotové střechy z tmavého plechu na drážku",
  },
  {
    id: "pergoly",
    title: "Pergoly",
    description:
      "Pergola na míru k domu, chatě nebo terase. Kryté posezení, které propojí dům se zahradou, navržené podle místa a způsobu užívání.",
    category: "Exteriér",
    buildingType: "Pergoly",
    icon: "pergola",
    ctaLabel: "Poptat pergolu",
    href: "/pergoly",
    image: "vizPergoly",
    imageAlt: "Ilustrační vizualizace dřevěné pergoly u domu",
  },
  {
    id: "altany",
    title: "Altány",
    description:
      "Dřevěný altán na míru jako kryté posezení v zahradě. Tesařská konstrukce a návrh podle pozemku, aby altán seděl k zahradě i k okolním stavbám.",
    category: "Exteriér",
    buildingType: "Altány",
    icon: "altan",
    ctaLabel: "Poptat altán",
    href: "/altany",
    image: "vizAltany",
    imageAlt: "Ilustrační vizualizace dřevěného altánu v zahradě",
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
    image: "vizMarkyzy",
    imageAlt: "Ilustrační vizualizace markýzy a stínění u domu",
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
    image: "vizPanely",
    imageAlt: "Ilustrační vizualizace sendvičového panelu s plechem a izolačním jádrem",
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
    image: "vizFasady",
    imageAlt: "Ilustrační vizualizace dřevěné fasády se svislými prkny",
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
    href: "/terasy",
    image: "vizTerasovaPrkna",
    imageAlt: "Ilustrační vizualizace terasy z dřevěných prken",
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
    image: "vizPloty",
    imageAlt: "Ilustrační vizualizace dřevěného plotu a brány",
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
    image: "vizOplechovani",
    imageAlt: "Ilustrační vizualizace oplechování střechy a detailů stavby",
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
    image: "vizZabradli",
    imageAlt: "Ilustrační vizualizace ocelového zábradlí",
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
    image: "vizBrany",
    imageAlt: "Ilustrační vizualizace kovové brány a vrat",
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
    image: "vizKovPergoly",
    imageAlt: "Ilustrační vizualizace kovové konstrukce pergoly",
  },
  {
    id: "zemni-vruty",
    title: "Zemní vruty",
    description:
      "Zemní vruty jako základ pro chaty, pergoly, terasy, altány i ploty. Řešení navrhneme podle pozemku a stavby.",
    category: "Exteriér",
    buildingType: "Zemní vruty",
    icon: "screws",
    ctaLabel: "Poptat zemní vruty",
    href: "/blog/zemni-vruty-terasa-a-chata",
  },
  {
    id: "akusticke-panely",
    title: "Akustické dřevěné panely",
    description:
      "Akustické dřevěné panely do obytného prostoru i do provozovny. Zklidní zvuk v místnosti a zároveň ji obléknou do dřeva. Návrh podle místnosti.",
    category: "Interiér",
    buildingType: "Akustické dřevěné panely",
    icon: "acoustic",
    ctaLabel: "Poptat akustické panely",
    href: "/akusticke-panely",
    image: "vizAkustika",
    imageAlt: "Ilustrační vizualizace akustických dřevěných lamelových panelů",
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
    image: "vizStropy",
    imageAlt: "Ilustrační vizualizace dřevěného stropu v interiéru",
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
    href: "/podlahy",
    image: "vizPodlahy",
    imageAlt: "Ilustrační vizualizace dřevěné podlahy v interiéru",
  },
];

export function catalogByCategory(category: CatalogCategory): CatalogProduct[] {
  return catalogProducts.filter((product) => product.category === category);
}

export function catalogById(id: string): CatalogProduct | undefined {
  return catalogProducts.find((product) => product.id === id);
}
