import { InquiryForm } from "../components/InquiryForm";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { RichText } from "../components/RichText";
import { StickyInquiryBar } from "../components/StickyInquiryBar";
import { articlesForProduct } from "../content/articles";
import { cabinCards, cabinPriceNote } from "../content/cabins";
import { IllustrationBadge } from "../components/IllustrationBadge";
import { catalogById } from "../content/catalog";
import { CatalogCard } from "../components/CatalogCard";
import { CabinPermitBenefit } from "../components/CabinPermitBenefit";
import { CabinPermitNote } from "../components/CabinPermitNote";
import {
  pergolaPlacements,
  processSteps,
  productLandings,
  type ProductLanding,
} from "../content/landings";
import { images } from "../image-manifest";
import {
  bioklimatickeSeo,
  chatySeo,
  linkSentence,
  terasySeo,
  type SeoLink,
  type SeoSection,
} from "../content/seo10";
import { pageHref, siteConfig } from "../site.config";


function HeroCtas({ primaryCta }: { primaryCta: string }) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a
        href="#poptavka"
        className="inline-flex items-center justify-center bg-[#c59b6d] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#120e0b] hover:bg-[#d8a876]"
      >
        {primaryCta}
      </a>
      <a
        href={`tel:${siteConfig.phoneTel}`}
        className="inline-flex items-center justify-center border border-[#c59b6d] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#f5eee6] hover:text-[#d8a876]"
      >
        Zavolat
      </a>
    </div>
  );
}

function CabinSizeCards() {
  return (
    <div>
      <p className="mb-6 max-w-3xl text-sm font-light leading-relaxed text-[#d6cec3]">
        Stavíme jakoukoliv chatu na zakázku. Karty níže jsou jen orientační příklady rozměrů, ne uzavřená řada.
      </p>
      <p className="mb-8 max-w-3xl border border-[#221c16] bg-[#0c0c0c] px-5 py-4 text-sm font-light leading-relaxed text-[#d6cec3]">
        {cabinPriceNote}
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {cabinCards.map((cabin) => (
          <article
            key={cabin.anchor}
            id={cabin.anchor}
            className="flex h-full flex-col border border-[#221c16] bg-[#0c0c0c] scroll-mt-28"
          >
            <div className="relative border-b border-[#221c16]">
              <ResponsiveImage
                image={images[cabin.image]}
                alt={cabin.imageAlt}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              {cabin.illustration && <IllustrationBadge className="absolute bottom-5 left-5" />}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#d8a876]">
                {cabin.area}
                <span className="px-2 text-[#8f8274]">/</span>
                Orientační příklad
              </p>
              {cabin.variantLabel && (
                <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#d8a876]">{cabin.variantLabel}</p>
              )}
              <h3 className="mt-3 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
                {cabin.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#b8aea2]">{cabin.description}</p>
              <p className="mt-3 flex-grow text-sm font-light leading-relaxed text-[#b8aea2]">{cabin.permit}</p>
              <div className="mt-6 space-y-2 border-t border-[#221c16] pt-4 text-sm font-semibold leading-relaxed text-[#d8a876]">
                <p>{cabin.basicPrice}</p>
                <p>{cabin.yearRoundPrice}</p>
              </div>
              <a
                href="#poptavka"
                className="mt-5 inline-flex items-center justify-center bg-[#c59b6d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
              >
                Poptat moji chatu
              </a>
            </div>
          </article>
        ))}
        {catalogById("garaz-60") && (
          <div className="h-full">
            <CatalogCard item={catalogById("garaz-60")!} layout="stavby" />
          </div>
        )}
      </div>
      <CabinPermitNote />
    </div>
  );
}

function TerraceComparison() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <article className="border border-[#221c16] bg-[#0c0c0c] p-6">
        <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Dřevo</h3>
        <p className="mt-4 text-sm font-light leading-relaxed text-[#d6cec3]">
          Přirozená kresba. Povrch potřebuje péči. Modřín se pro udržení barvy olejuje.
        </p>
      </article>
      <article className="border border-[#221c16] bg-[#0c0c0c] p-6">
        <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">WPC</h3>
        <p className="mt-4 text-sm font-light leading-relaxed text-[#d6cec3]">
          Neolejuje se, stačí zametat a mýt. Vypadá jinak než dřevo a tmavé odstíny se na slunci mohou víc zahřívat.
        </p>
      </article>
      <p className="text-sm font-light leading-relaxed text-[#d6cec3] md:col-span-2">
        Dřevěnou i WPC terasu stavíme i kolem bazénu. Tvar a šířku ochozu určíme podle bazénu a pozemku. Cena na zakázku.
      </p>
    </div>
  );
}

function PergolaPlacements() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {pergolaPlacements.map((item) => (
        <article key={item.title} className="border border-[#221c16] bg-[#0c0c0c] p-6">
          <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">{item.title}</h3>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#d6cec3]">{item.text}</p>
        </article>
      ))}
      <p className="text-sm font-semibold text-[#d8a876] md:col-span-3">Cena na zakázku</p>
    </div>
  );
}

function SeoCopy({ sections, links }: { sections?: SeoSection[]; links: SeoLink[] }) {
  return (
    <section className="container mx-auto mt-16 max-w-3xl px-6">
      {sections?.map((section) => (
        <div key={section.h2} className="mt-10 first:mt-0">
          <h2 className="mb-5 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">{section.h2}</h2>
          <div className="space-y-5 text-base font-light leading-relaxed text-[#d6cec3]">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
      <div className={`${sections ? "mt-10" : ""} space-y-4 text-base font-light leading-relaxed text-[#d6cec3]`}>
        {links.map((link) => (
          <p key={link.sentence}>
            <RichText text={linkSentence(link)} />
          </p>
        ))}
      </div>
    </section>
  );
}

export function ConversionLanding({ landing }: { landing: ProductLanding }) {
  const related = landing.path === "/chaty" ? articlesForProduct("/chaty") : [];

  return (
    <>
      <article className="pb-8 pt-28 md:pt-32">
        <section className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">{landing.eyebrow}</p>
              <h1 className="font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">{landing.h1}</h1>
              <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#d6cec3]">{landing.subtitle}</p>
              {landing.path === "/chaty" && (
                <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#d6cec3]">
                  Jak stavíme{" "}
                  <a href={pageHref("/blog/zemni-vruty-terasa-a-chata")} className="text-[#d8a876] underline underline-offset-4">
                    chaty a terasy na zemních vrutech
                  </a>
                  .
                </p>
              )}
              {landing.path === "/terasy" && (
                <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#d6cec3]">
                  Terasy stavíme také na{" "}
                  <a href={pageHref("/blog/zemni-vruty-terasa-a-chata")} className="text-[#d8a876] underline underline-offset-4">
                    zemních vrutech
                  </a>
                  .
                </p>
              )}
              {landing.path === "/chaty" && <CabinPermitBenefit className="mt-5" />}
              <HeroCtas primaryCta={landing.primaryCta} />
            </div>
            <figure className="border border-[#221c16] bg-[#0c0c0c]">
              <ResponsiveImage
                image={images[landing.hero.image]}
                alt={landing.hero.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="border-t border-[#221c16] px-4 py-3 text-xs font-light text-[#b8aea2]">
                {landing.hero.caption}
                {landing.hero.caption.includes("Ilustrační") ? "" : " Ilustrační vizualizace."}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="container mx-auto mt-16 px-6">
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Proč DRAXOR</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {landing.why.map((item) => (
              <article key={item.title} className="border border-[#221c16] bg-[#0c0c0c] p-6">
                <h3 className="font-headline text-xl font-bold uppercase tracking-tight text-[#fbf8f5]">{item.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#d6cec3]">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container mx-auto mt-16 px-6" id={landing.path === "/chaty" ? "velikosti-chat" : undefined}>
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
            {landing.variantTitle}
          </h2>
          {landing.path === "/chaty" && <CabinSizeCards />}
          {landing.path === "/terasy" && catalogById("terasova-prkna") && (
            <div className="max-w-xl">
              <CatalogCard item={catalogById("terasova-prkna")!} />
            </div>
          )}
          {landing.path === "/bioklimaticke-pergoly" && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {catalogById("pergoly") && <CatalogCard item={catalogById("pergoly")!} />}
              {catalogById("kovove-konstrukce-pergol") && <CatalogCard item={catalogById("kovove-konstrukce-pergol")!} />}
            </div>
          )}
        </section>

        <section className="container mx-auto mt-16 px-6">
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
            {landing.photosTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {landing.photos.map((item) => (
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
        </section>

        <section className="container mx-auto mt-16 max-w-3xl px-6">
          <h2 className="mb-6 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
            Materiál a provedení
          </h2>
          <ul className="space-y-3 text-base font-light leading-relaxed text-[#d6cec3]">
            {landing.materialVisible.map((item) => (
              <li key={item} className="border-l border-[#c59b6d] pl-4">
                {item}
              </li>
            ))}
          </ul>
          <details className="mt-6 border border-[#221c16] bg-[#0c0c0c]">
            <summary className="cursor-pointer px-5 py-4 text-sm font-bold uppercase tracking-wider text-[#d8a876]">
              Podrobnosti k materiálu a provedení
            </summary>
            <div className="space-y-3 border-t border-[#221c16] px-5 py-4 text-sm font-light leading-relaxed text-[#d6cec3]">
              {landing.materialDetails.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </details>
        </section>

        <section className="container mx-auto mt-16 px-6">
          <h2 className="mb-8 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Postup</h2>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step} className="border border-[#221c16] bg-[#0c0c0c] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d8a876]">
                  {index + 1}
                  {index < processSteps.length - 1 ? " →" : ""}
                </p>
                <p className="mt-3 font-headline text-xl font-bold uppercase tracking-tight text-[#fbf8f5]">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {landing.path === "/terasy" && <SeoCopy sections={terasySeo.sections} links={terasySeo.links} />}
        {landing.path === "/chaty" && <SeoCopy links={chatySeo.links} />}
        {landing.path === "/bioklimaticke-pergoly" && <SeoCopy links={bioklimatickeSeo.links} />}

        <section className="container mx-auto mt-16 max-w-3xl px-6">
          <h2 className="mb-6 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">Časté otázky</h2>
          <div className="space-y-3">
            {landing.faqs.map((faq) => (
              <details key={faq.q} className="border border-[#221c16] bg-[#0c0c0c]">
                <summary className="cursor-pointer px-5 py-4 text-base font-bold text-[#fbf8f5]">{faq.q}</summary>
                <p className="border-t border-[#221c16] px-5 py-4 text-sm font-light leading-relaxed text-[#d6cec3]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </article>

      <InquiryForm preferredType={landing.inquiryType} heading={landing.formTitle} lead={landing.formLead} />

      {related.length > 0 && (
        <section className="container mx-auto max-w-3xl px-6 pb-8 pt-4">
          <h2 className="mb-4 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
            Mohlo by vás zajímat
          </h2>
          <ul className="space-y-3">
            {related.slice(0, 3).map((article) => (
              <li key={article.slug}>
                <a href={pageHref(`/blog/${article.slug}`)} className="text-[#d8a876] underline underline-offset-4">
                  {article.h1}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container mx-auto max-w-3xl px-6 pb-16">
        <h2 className="mb-4 font-headline text-2xl font-bold uppercase tracking-tight text-[#fbf8f5]">
          Související služby
        </h2>
        <ul className="space-y-3 text-base font-light text-[#d6cec3]">
          {landing.path === "/chaty" && (
            <>
              <li>
                <a href={pageHref("/terasy")} className="text-[#d8a876] underline underline-offset-4">
                  Terasy na míru
                </a>
              </li>
              <li>
                <a href={pageHref("/pergoly")} className="text-[#d8a876] underline underline-offset-4">
                  Pergoly na míru
                </a>
              </li>
              <li>
                <a href={pageHref("/a-frame-chata")} className="text-[#d8a876] underline underline-offset-4">
                  A-frame chaty
                </a>
              </li>
              <li>
                <a href={pageHref("/blog/zemni-vruty-terasa-a-chata")} className="text-[#d8a876] underline underline-offset-4">
                  Chaty a terasy na zemních vrutech
                </a>
              </li>
            </>
          )}
          {landing.path === "/terasy" && (
            <>
              <li>
                <a href={pageHref("/chaty")} className="text-[#d8a876] underline underline-offset-4">
                  Dřevěné chaty s obkladem
                </a>
              </li>
              <li>
                <a href={pageHref("/pergoly")} className="text-[#d8a876] underline underline-offset-4">
                  Pergoly na míru
                </a>
              </li>
              <li>
                <a href={pageHref("/altany")} className="text-[#d8a876] underline underline-offset-4">
                  Dřevěné altány
                </a>
              </li>
              <li>
                <a href={pageHref("/blog/zemni-vruty-terasa-a-chata")} className="text-[#d8a876] underline underline-offset-4">
                  Terasa na zemních vrutech
                </a>
              </li>
            </>
          )}
          {landing.path === "/bioklimaticke-pergoly" && (
            <>
              <li>
                <a href={pageHref("/pergoly")} className="text-[#d8a876] underline underline-offset-4">
                  Přehled pergol
                </a>
              </li>
              <li>
                <a href={pageHref("/terasy")} className="text-[#d8a876] underline underline-offset-4">
                  Terasy na míru
                </a>
              </li>
              <li>
                <a href={pageHref("/altany")} className="text-[#d8a876] underline underline-offset-4">
                  Dřevěné altány
                </a>
              </li>
            </>
          )}
        </ul>
      </section>

      <StickyInquiryBar />
    </>
  );
}

export function conversionLandingFor(path: string): ProductLanding | undefined {
  if (path === "/chaty" || path === "/terasy" || path === "/bioklimaticke-pergoly") {
    return productLandings[path];
  }
  return undefined;
}
