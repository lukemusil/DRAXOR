import { images } from "../image-manifest";
import { siteConfig } from "../site.config";
import type { ImageKey } from "./products";

/**
 * Schválené orientační ceny od pro dřevěné chaty s obkladem.
 * Na webu jen „od“, bez horní ceny, bez rozmezí a bez údaje o DPH.
 */
export const cabinsPath = "/chaty";

export const cabinPriceNote =
  "Uvedené ceny jsou orientační ceny od. Platí pro základní provedení, bez základové desky a základů. Přesnou cenu spočítáme podle materiálů, provedení a vašeho pozemku.";

export type CabinOffer = {
  anchor: string;
  title: string;
  area: string;
  use: string;
  description: string;
  priceCzk: number;
  priceLabel: string;
  image: ImageKey;
  imageAlt: string;
};

function cabinPriceLabel(amount: number): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `od ${grouped} Kč`;
}

const approvedPrices = [
  [625000, "od 625 000 Kč"],
  [1000000, "od 1 000 000 Kč"],
  [1500000, "od 1 500 000 Kč"],
] as const;

for (const [amount, label] of approvedPrices) {
  if (cabinPriceLabel(amount) !== label) {
    throw new Error(`Cena ${amount} neodpovídá schválenému znění „${label}“.`);
  }
}

export const cabinOffers: CabinOffer[] = [
  {
    anchor: "chata-25",
    title: "Chata 25 m²",
    area: "25 m²",
    use: "Víkendová chata",
    description:
      "Kompaktní chata na víkend ve dvou. Místo na spaní, vaření a posezení, když na pozemku nechcete velkou stavbu.",
    priceCzk: 625000,
    priceLabel: cabinPriceLabel(625000),
    image: "roof",
    imageAlt: "Ilustrační foto menší rámové chaty s dřevěným obkladem",
  },
  {
    anchor: "chata-40",
    title: "Chata 40 m²",
    area: "40 m²",
    use: "Rekreační chata",
    description:
      "Rekreační chata pro menší rodinu. Víc místa než víkendová velikost, dispozici navrhneme podle vás a podle pozemku.",
    priceCzk: 1000000,
    priceLabel: cabinPriceLabel(1000000),
    image: "timberHouse",
    imageAlt: "Ilustrační foto dřevěné chaty s obkladem a falcovanou střechou",
  },
  {
    anchor: "chata-60",
    title: "Chata 60 m²",
    area: "60 m²",
    use: "Prostorná chata",
    description:
      "Prostornější chata na delší pobyt. Hodí se, když chcete víc místností, úložného prostoru a klidu pro rodinu.",
    priceCzk: 1500000,
    priceLabel: cabinPriceLabel(1500000),
    image: "hero",
    imageAlt: "Ilustrační foto prostornější dřevěné chaty s obkladem",
  },
];

function cabinImageUrl(image: ImageKey): string {
  const asset = images[image];
  const src = asset.jpg[asset.jpg.length - 1]?.src ?? "/og-image.jpg";
  return `${siteConfig.siteUrl}${src}`;
}

/** Product + Offer pro tři chaty. Bez adresy, bez horní ceny. */
export function buildCabinProductsJsonLd(): Record<string, unknown>[] {
  return cabinOffers.map((cabin) => {
    const url = `${siteConfig.siteUrl}${cabinsPath}#${cabin.anchor}`;
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: cabin.title,
      description: cabin.description,
      url,
      image: cabinImageUrl(cabin.image),
      brand: { "@type": "Brand", name: "DRAXOR" },
      areaServed: ["Brno a okolí", { "@type": "AdministrativeArea", name: "Jihomoravský kraj" }],
      offers: {
        "@type": "Offer",
        url,
        priceCurrency: "CZK",
        price: cabin.priceCzk,
        lowPrice: cabin.priceCzk,
        availability: "https://schema.org/InStock",
      },
    };
  });
}
