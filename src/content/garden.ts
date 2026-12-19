import { images } from "../image-manifest";
import type { ResponsiveAsset } from "../components/ResponsiveImage";

export const gardenPath = "/zahrada";
export const gardenWorkPath = "/zahradni-prace";

export type GardenItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: ResponsiveAsset;
  imageAlt: string;
  priceLabel?: string;
  linkLabel: string;
};

export const gardenItems: GardenItem[] = [
  {
    id: "terasy",
    title: "Terasy",
    description:
      "Dřevěné terasy na míru k domu, chatě i dřevostavbě. Spodní konstrukce, spád a čisté napojení na zahradu v Brně a okolí.",
    href: "/terasy",
    image: images.timberHouse,
    imageAlt: "Dřevěná terasa u dřevostavby se schody do zahrady",
    linkLabel: "Více o terasách",
  },
  {
    id: "pergoly",
    title: "Pergoly",
    description:
      "Hliníkové bioklimatické pergoly s natáčecími lamelami a stíněním. Samostatná konstrukce k domu, chatě nebo terase.",
    href: "/bioklimaticke-pergoly",
    image: images.pergola,
    imageAlt: "Hliníková bioklimatická pergola s natáčecími lamelami",
    linkLabel: "Více o pergolách",
  },
  {
    id: "zahradni-prace",
    title: "Zahradní práce",
    description:
      "Dřevěné prvky do zahrady na míru: ploty, vyvýšené záhony, schody, zábradlí, přístřešky a úpravy okolí chaty či terasy.",
    href: gardenWorkPath,
    image: images.brushed,
    imageAlt: "Kartáčovaný dřevěný povrch pro zahradní prvky na míru",
    priceLabel: "Cena na zakázku",
    linkLabel: "Více o zahradních pracích",
  },
  {
    id: "altany",
    title: "Altány",
    description:
      "Dřevěné altány na míru jako kryté posezení v zahradě. Tesařská konstrukce, severské dřevo a návrh podle pozemku.",
    href: "/altany",
    image: images.wood,
    imageAlt: "Tesařská dřevěná konstrukce při stavbě",
    linkLabel: "Více o altánech",
  },
];

export const gardenSeo = {
  title: "Zahrada – terasy, pergoly, altány a zahradní práce | DRAXOR",
  description:
    "Zahradní stavby DRAXOR z Brna: terasy, pergoly, altány a zahradní práce na míru v Brně a okolí a v Jihomoravském kraji.",
  h1: "Zahrada",
} as const;
