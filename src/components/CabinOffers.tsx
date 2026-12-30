import { useRef, type ReactNode, type RefObject } from "react";
import { ResponsiveImage } from "./ResponsiveImage";
import { CatalogCard } from "./CatalogCard";
import { CabinPermitBenefit } from "./CabinPermitBenefit";
import { CabinPermitNote } from "./CabinPermitNote";
import { IllustrationBadge } from "./IllustrationBadge";
import { cabinCards, cabinPriceNote, cabinsPath, type CabinOffer } from "../content/cabins";
import { catalogByCategory } from "../content/catalog";
import { images } from "../image-manifest";
import { pageHref } from "../site.config";
import { homepageAframeLink, linkSentence } from "../content/seo10";
import { RichText } from "./RichText";
import { CarouselNav, InfiniteCarousel, type InfiniteCarouselHandle } from "./InfiniteCarousel";

const homeStavbyCatalog = catalogByCategory("Stavby");

const inquiryHref = "/?typ=Dřevěná chata s obkladem#poptavka";

function CabinCard({
  cabin,
  placement,
  index,
}: {
  cabin: CabinOffer;
  placement: "home" | "page";
  index: number;
}) {
  const detailsHref = pageHref(`${cabinsPath}#${cabin.anchor}`);
  const imageSizes = placement === "home" ? "(min-width: 768px) 42vw, 86vw" : "(min-width: 768px) 33vw, 100vw";

  return (
    <article
      id={placement === "page" ? cabin.anchor : undefined}
      className="flex h-full flex-col border border-[#221c16] bg-[#0c0c0c] scroll-mt-28"
    >
      {placement === "home" ? (
        <a href={detailsHref} className="relative block border-b border-[#221c16]">
          <ResponsiveImage
            image={images[cabin.image]}
            alt={cabin.imageAlt}
            sizes={imageSizes}
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
          {cabin.illustration && <IllustrationBadge className="absolute bottom-5 left-5" />}
        </a>
      ) : (
        <div className="relative border-b border-[#221c16]">
          <ResponsiveImage
            image={images[cabin.image]}
            alt={cabin.imageAlt}
            sizes={imageSizes}
            className="aspect-[4/3] w-full object-cover"
          />
          {cabin.illustration && <IllustrationBadge className="absolute bottom-5 left-5" />}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] uppercase tracking-widest font-semibold text-[#d8a876]">
          {cabin.area}
          <span className="px-2 text-[#8f8274]">/</span>
          {cabin.use}
        </p>
        {cabin.variantLabel && (
          <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#d8a876]">{cabin.variantLabel}</p>
        )}
        <h3 className="mt-3 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
          {placement === "home" ? (
            <a href={detailsHref} className="hover:text-[#d8a876] transition-colors">
              {cabin.title}
            </a>
          ) : (
            cabin.title
          )}
        </h3>
        <p className="mt-3 text-sm leading-relaxed font-light text-[#b8aea2]">{cabin.description}</p>
        <p className="mt-3 flex-grow text-sm leading-relaxed font-light text-[#b8aea2]">{cabin.permit}</p>
        <div className="mt-6 space-y-2 border-t border-[#221c16] pt-4 text-sm font-semibold leading-relaxed text-[#d8a876]">
          <p>{cabin.basicPrice}</p>
          <p>{cabin.yearRoundPrice}</p>
        </div>
        <a
          href={inquiryHref}
          className="mt-5 inline-flex items-center justify-center bg-[#c59b6d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5eee6]"
        >
          Spočítat moji chatu
        </a>
      </div>
    </article>
  );
}

function HomeCabinCarousel({ carouselRef }: { carouselRef: RefObject<InfiniteCarouselHandle | null> }) {
  return (
    <InfiniteCarousel ref={carouselRef} label="Dřevěné chaty" gapClassName="gap-6" gap="1.5rem">
      {cabinCards.map((cabin, index) => (
        <div key={cabin.anchor} className="h-full">
          <CabinCard cabin={cabin} placement="home" index={index} />
        </div>
      ))}
      {homeStavbyCatalog.map((item) => (
        <div key={item.id} className="h-full">
          <CatalogCard item={item} layout="stavby" />
        </div>
      ))}
    </InfiniteCarousel>
  );
}

function CabinCards({
  placement,
  carouselRef,
}: {
  placement: "home" | "page";
  carouselRef?: RefObject<InfiniteCarouselHandle | null>;
}) {
  if (placement === "home" && carouselRef) return <HomeCabinCarousel carouselRef={carouselRef} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cabinCards.map((cabin, index) => (
        <div key={cabin.anchor} className="h-full">
          <CabinCard cabin={cabin} placement="page" index={index} />
        </div>
      ))}
    </div>
  );
}

function HomeCabinOffers({ note }: { note: ReactNode }) {
  const carouselRef = useRef<InfiniteCarouselHandle>(null);

  return (
    <div id="drevene-chaty" data-cabin-offers="home" className="mb-12">
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#d8a876] font-bold block mb-2">Stavby</span>
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4 font-headline uppercase text-[#fbf8f5]">
            Chaty a garáže s dřevěným obkladem
          </h3>
          <CabinPermitBenefit className="mb-4" />
          <p className="text-[#b8aea2] text-base md:text-lg font-light leading-relaxed">
            Stavíme jakoukoliv chatu na zakázku v rámové konstrukci two-by-four s dřevěným obkladem Thermowood. Rozměry 25 m², 40 m² a 60 m² jsou orientační příklady.
          </p>
        </div>
        <CarouselNav onPrev={() => carouselRef.current?.prev()} onNext={() => carouselRef.current?.next()} />
      </div>
      {note}
      <CabinCards placement="home" carouselRef={carouselRef} />
      <CabinPermitNote />
      <p className="mt-8 text-sm font-light text-[#b8aea2]">
        <a href={pageHref(cabinsPath)} className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]">
          Všechny chaty →
        </a>
      </p>
      <p className="mt-4 text-sm font-light leading-relaxed text-[#b8aea2]">
        <RichText text={linkSentence(homepageAframeLink)} />
      </p>
    </div>
  );
}

export function CabinOffers({ placement }: { placement: "home" | "page" }) {
  const note = (
    <p className="mb-8 max-w-3xl border border-[#221c16] bg-[#0c0c0c] px-5 py-4 text-sm leading-relaxed font-light text-[#d6cec3]">
      {cabinPriceNote}
    </p>
  );

  if (placement === "home") {
    return <HomeCabinOffers note={note} />;
  }

  return (
    <div id="velikosti-chat" data-cabin-offers="page">
      <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-6">
        Orientační příklady rozměrů
      </h2>
      {note}
      <CabinCards placement="page" />
      <CabinPermitNote />
    </div>
  );
}
