import { images } from "../image-manifest";
import type { ResponsiveAsset } from "../components/ResponsiveImage";

export const gardenPath = "/zahrada";
export const gardenWorkPath = "/zahradni-prace";

export type GardenItem = {
  id: string;
  title: string;
  highlight?: string;
  description: string;
  href: string;
  image: ResponsiveAsset;
  imageAlt: string;
  priceLabel?: string;
  linkLabel: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export const gardenItems: GardenItem[] = [
  {
    id: "terasy",
    title: "Terasy",
    highlight: "Terasy kolem bazénu",
    description:
      "Dřevěné i WPC terasy kolem bazénu na míru, k domu, chatě i dřevostavbě. Spodní konstrukce, spád a čisté napojení na zahradu v Brně a okolí.",
    href: "/terasy",
    image: images.timberHouse,
    imageAlt: "Dřevěná terasa u dřevostavby se schody do zahrady",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o terasách",
    ctaHref: "/#poptavka",
    ctaLabel: "Nezávazná poptávka",
  },
  {
    id: "pergoly",
    title: "Pergoly",
    description:
      "Hliníkové bioklimatické pergoly s natáčecími lamelami a stíněním. Samostatná konstrukce k domu, chatě nebo terase.",
    href: "/bioklimaticke-pergoly",
    image: images.pergola,
    imageAlt: "Hliníková bioklimatická pergola s natáčecími lamelami",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o pergolách",
    ctaHref: "/#poptavka",
    ctaLabel: "Nezávazná poptávka",
  },
  {
    id: "zahradni-prace",
    title: "Zahradní práce",
    highlight: "Kompletace zahradních prací",
    description:
      "Kompletace zahradních prací a dřevěné prvky na míru: ploty, vyvýšené záhony, schody, zábradlí, přístřešky a úpravy okolí chaty či terasy.",
    href: gardenWorkPath,
    image: images.brushed,
    imageAlt: "Kartáčovaný dřevěný povrch pro zahradní prvky na míru",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o zahradních pracích",
    ctaHref: "/#poptavka",
    ctaLabel: "Nezávazná poptávka",
  },
  {
    id: "altany",
    title: "Altány",
    description:
      "Dřevěné altány na míru jako kryté posezení v zahradě. Tesařská konstrukce, severské dřevo a návrh podle pozemku.",
    href: "/altany",
    image: images.wood,
    imageAlt: "Tesařská dřevěná konstrukce při stavbě",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o altánech",
    ctaHref: "/#poptavka",
    ctaLabel: "Nezávazná poptávka",
  },
  {
    id: "zahradni-architektura",
    title: "Zahradní architektura",
    description:
      "Dřevěné prvky zahradní architektury na míru: altány, pergoly, terasy, vyvýšené záhony, ploty, dřevěné chodníky, posezení a úpravy zahrad v Brně a okolí.",
    href: gardenWorkPath,
    image: images.roof,
    imageAlt: "Dřevěná stavba s obkladem při realizaci zahradní architektury",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o zahradních pracích",
    ctaHref: "/#poptavka",
    ctaLabel: "Nezávazná poptávka",
  },
];

export const homeGardenItems: GardenItem[] = gardenItems.filter(
  (item) => item.id === "terasy" || item.id === "pergoly",
);

export const gardenSeo = {
  title: "Exteriér a zahradní architektura | DRAXOR",
  description:
    "Exteriér DRAXOR z Brna: zahradní architektura, terasy kolem bazénu, pergoly, altány a kompletace zahradních prací na míru v Brně a okolí a v Jihomoravském kraji.",
  h1: "Exteriér a zahradní architektura",
} as const;
