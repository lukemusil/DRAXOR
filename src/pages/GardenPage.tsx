import { ArrowRight } from "lucide-react";
import { InquiryForm } from "../components/InquiryForm";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { StickyInquiryBar } from "../components/StickyInquiryBar";
import { catalogByCategory } from "../content/catalog";
import { CatalogCard } from "../components/CatalogCard";
import { IllustrationBadge } from "../components/IllustrationBadge";
import { gardenItems, type GardenItem } from "../content/garden";
import { gardenLanding } from "../content/landings";
import { images } from "../image-manifest";
import { pageHref, siteConfig } from "../site.config";
import { linkSentence, zahradaSeoCopy } from "../content/seo10";
import { RichText } from "../components/RichText";

export function GardenCard({
  item,
  imageSizes,
  eager = false,
}: {
  item: GardenItem;
  imageSizes: string;
  eager?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col border border-[#221c16] bg-[#0c0c0c]">
      <a href={pageHref(item.href)} className="relative block aspect-[4/5] overflow-hidden border-b border-[#221c16]">
        <ResponsiveImage
          image={item.image}
          alt={item.imageAlt}
          sizes={imageSizes}
          priority={eager}
          decoding={eager ? "sync" : "async"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-5 left-5 border border-[#c59b6d]/30 bg-black/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#ecd7be]">
          Exteriér
        </span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] group-hover:text-[#d8a876] transition-colors">
          <a href={pageHref(item.href)}>{item.title}</a>
        </h3>
        {item.highlight && (
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#d8a876]">{item.highlight}</p>
        )}
        {item.priceLabel && <p className="mb-2 text-sm font-semibold text-[#d8a876]">{item.priceLabel}</p>}
        <p className="mb-4 flex-grow text-sm leading-relaxed font-light text-[#b8aea2]">{item.description}</p>
        <a
          href={pageHref(item.href)}
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#d8a876] hover:text-[#f5eee6] transition-colors"
        >
          <span>{item.linkLabel}</span>
          <ArrowRight size={14} />
        </a>
        {item.ctaHref && item.ctaLabel && (
          <a
            href={pageHref(item.ctaHref)}
            className="mt-4 inline-flex items-center justify-center bg-[#c59b6d] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
          >
            {item.ctaLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export function GardenCards({ items = gardenItems }: { items?: readonly GardenItem[] }) {
  const twoColumn = items.length <= 2;
  const gridClass = twoColumn
    ? "grid grid-cols-1 md:grid-cols-2 gap-8"
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8";
  const imageSizes = twoColumn
    ? "(min-width: 768px) 50vw, 100vw"
    : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw";

  return (
    <div className={gridClass}>
      {items.map((item) => (
        <div key={item.id} className="h-full">
          <GardenCard item={item} imageSizes={imageSizes} />
        </div>
      ))}
    </div>
  );
}

export function GardenPage() {
  return (
    <>
      <article className="pb-8 pt-28 md:pt-32">
        <section className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">{gardenLanding.eyebrow}</p>
              <h1 className="font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">
                {gardenLanding.h1}
              </h1>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#d6cec3]">{gardenLanding.subtitle}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#poptavka"
                  className="inline-flex items-center justify-center bg-[#c59b6d] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#120e0b] hover:bg-[#d8a876]"
                >
                  {gardenLanding.primaryCta}
                </a>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="inline-flex items-center justify-center border border-[#c59b6d] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#f5eee6] hover:text-[#d8a876]"
                >
                  Zavolat
                </a>
              </div>
            </div>
            <figure className="relative border border-[#221c16] bg-[#0c0c0c]">
              <ResponsiveImage
                image={images[gardenLanding.hero.image]}
                alt={gardenLanding.hero.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
              <IllustrationBadge className="absolute bottom-5 left-5" />
            </figure>
          </div>
        </section>

        <section className="container mx-auto mt-16 px-6">
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Exteriér</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {catalogByCategory("Exteriér").map((item) => (
              <div key={item.id} className="h-full">
                <CatalogCard item={item} />
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto mt-16 px-6">
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Ilustrační vizualizace</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gardenLanding.photos.map((item) => (
              <figure key={item.alt} className="overflow-hidden border border-[#221c16] bg-[#0c0c0c]">
                <ResponsiveImage
                  image={images[item.image]}
                  alt={item.alt}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  pictureClassName="block w-full"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="border-t border-[#221c16] px-4 py-3 text-xs font-light text-[#b8aea2]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-sm font-semibold text-[#d8a876]">Cena na zakázku</p>
          <div className="mt-8 space-y-4 text-base font-light leading-relaxed text-[#d6cec3]">
            {zahradaSeoCopy.links.map((link) => (
              <p key={link.sentence}>
                <RichText text={linkSentence(link)} />
              </p>
            ))}
          </div>
        </section>
      </article>

      <div>
        <InquiryForm
          preferredType={gardenLanding.inquiryType}
          heading={gardenLanding.formTitle}
          lead={gardenLanding.formLead}
        />
      </div>
      <StickyInquiryBar />
    </>
  );
}
