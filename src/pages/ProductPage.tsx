import { ArrowRight } from "lucide-react";
import { CabinOffers } from "../components/CabinOffers";
import { CatalogCard } from "../components/CatalogCard";
import { catalogByCategory, catalogById } from "../content/catalog";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { articlesForProduct } from "../content/articles";
import { cabinsPath } from "../content/cabins";
import type { Block, ProductPageData } from "../content/products";
import { images } from "../image-manifest";
import { pageHref, siteConfig } from "../site.config";
import { podlahySeo, strechySeo } from "../content/seo10";
import { ConversionLanding, conversionLandingFor } from "./ConversionLanding";

function Rich({ text, inquiryHref }: { text: string; inquiryHref: string }) {
  const phone = siteConfig.phoneDisplay;
  const chunks = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {chunks.map((chunk, index) => {
        const plain = chunk.startsWith("**") && chunk.endsWith("**") ? chunk.slice(2, -2) : chunk;
        const strong = chunk !== plain;
        const withPhone = plain.includes(phone) ? (
          <>
            {plain.split(phone)[0]}
            <a href={`tel:${siteConfig.phoneTel}`} className="text-[#d8a876] underline underline-offset-4">
              {phone}
            </a>
            {plain.split(phone)[1]}
          </>
        ) : plain.includes("poptávkový formulář") ? (
          <>
            {plain.split("poptávkový formulář")[0]}
            <a href={inquiryHref} className="text-[#d8a876] underline underline-offset-4">
              poptávkový formulář
            </a>
            {plain.split("poptávkový formulář")[1]}
          </>
        ) : (
          plain.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, partIndex) => {
            const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
            if (!link) return <span key={partIndex}>{part}</span>;
            return (
              <a key={partIndex} href={pageHref(link[2])} className="text-[#d8a876] underline underline-offset-4">
                {link[1]}
              </a>
            );
          })
        );
        return strong ? (
          <strong key={index} className="font-semibold text-[#f5eee6]">
            {withPhone}
          </strong>
        ) : (
          <span key={index}>{withPhone}</span>
        );
      })}
    </>
  );
}

function Blocks({ blocks, inquiryHref }: { blocks: Block[]; inquiryHref: string }) {
  return (
    <div className="space-y-5 text-[#d6cec3] text-base leading-relaxed font-light">
      {blocks.map((block, index) => {
        if (block.t === "h2") {
          return (
            <h2
              key={index}
              className="pt-4 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]"
            >
              {block.text}
            </h2>
          );
        }
        if (block.t === "p") {
          return (
            <p key={index}>
              <Rich text={block.text} inquiryHref={inquiryHref} />
            </p>
          );
        }
        if (block.t === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>
                  <Rich text={item} inquiryHref={inquiryHref} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={index} className="list-decimal space-y-2 pl-5">
            {block.items.map((item) => (
              <li key={item}>
                <Rich text={item} inquiryHref={inquiryHref} />
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}

export function ProductPage({ product }: { product: ProductPageData }) {
  const landing = conversionLandingFor(product.path);
  if (landing) return <ConversionLanding landing={landing} />;

  const inquiryHref = `/?typ=${encodeURIComponent(product.buildingType)}#poptavka`;
  const related = articlesForProduct(product.path);
  const isCabins = product.path === cabinsPath;

  return (
    <article className="pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-[#d8a876] font-bold mb-3">{product.eyebrow}</p>
        <h1 className={`text-4xl md:text-5xl font-bold tracking-tight font-headline text-[#fbf8f5] ${isCabins ? "" : "mb-8"}`}>
          {product.h1}
        </h1>
        {!isCabins && <Blocks blocks={product.lead} inquiryHref={inquiryHref} />}
      </div>

      {isCabins && (
        <>
          <div className="container mx-auto px-6 mt-10">
            <CabinOffers placement="page" />
          </div>
          <div className="container mx-auto px-6 max-w-3xl mt-16">
            <Blocks blocks={product.lead} inquiryHref={inquiryHref} />
          </div>
        </>
      )}

      {(product.path === "/a-frame-chata" || product.path === "/drevostavby") && (
        <div className="container mx-auto px-6 mt-16">
          <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-6">
            Dřevěné chaty s obkladem
          </h2>
          <p className="mb-8 max-w-3xl text-sm font-light leading-relaxed text-[#d6cec3]">
            Aktuální nabídka staveb je na stránce chat. Rozměry 25 m², 40 m² a 60 m² jsou orientační příklady.
          </p>
          <a href={pageHref("/chaty")} className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]">
            Dřevěné chaty s obkladem →
          </a>
        </div>
      )}

      {product.path === "/altany" && catalogById("altany") && (
        <div className="container mx-auto px-6 mt-16 max-w-xl">
          <CatalogCard item={catalogById("altany")!} />
        </div>
      )}

      {product.path === "/akusticke-panely" && catalogById("akusticke-panely") && (
        <div className="container mx-auto px-6 mt-16 max-w-xl">
          <CatalogCard item={catalogById("akusticke-panely")!} />
        </div>
      )}

      {product.path === "/zahradni-prace" && (
        <div className="container mx-auto px-6 mt-16">
          <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-6">Exteriér</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {catalogByCategory("Exteriér").map((item) => (
              <div key={item.id} className="h-full">
                <CatalogCard item={item} />
              </div>
            ))}
          </div>
        </div>
      )}

      {product.gallery.length > 0 && (
        <div className="container mx-auto px-6 mt-16">
          <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-6">Galerie</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {product.gallery.map((item) => (
              <div key={item.alt} className="overflow-hidden rounded-lg border border-[#221c16] bg-[#0c0c0c]">
                <ResponsiveImage
                  image={images[item.image]}
                  alt={item.alt}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="container mx-auto px-6 max-w-3xl mt-16">
        <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-6">Časté otázky</h2>
        <div className="space-y-6">
          {product.faqs.map((faq) => (
            <section key={faq.q}>
              <h3 className="text-lg font-bold text-[#fbf8f5] mb-2">{faq.q}</h3>
              <p className="text-[#d6cec3] text-sm leading-relaxed font-light">{faq.a}</p>
            </section>
          ))}
        </div>
        <div className="mt-14">
          <Blocks blocks={product.closing} inquiryHref={inquiryHref} />
          {(product.path === "/zahradni-prace" || product.path === "/terasy") && (
            <p className="mt-8 text-sm font-semibold text-[#d8a876]">Cena na zakázku</p>
          )}
          <a
            href={
              product.path === "/podlahy"
                ? pageHref(podlahySeo.cta.url)
                : product.path === "/strechy"
                  ? pageHref(strechySeo.cta.url)
                  : product.path === "/zahradni-prace" || product.path === "/terasy"
                    ? "/#poptavka"
                    : inquiryHref
            }
            className={`${product.path === "/zahradni-prace" || product.path === "/terasy" ? "mt-4" : "mt-8"} inline-flex items-center gap-2 rounded-md bg-[#c59b6d] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]`}
          >
            {product.path === "/chaty"
              ? "Spočítat moji chatu"
              : product.path === "/podlahy"
                ? podlahySeo.cta.button
                : product.path === "/strechy"
                  ? strechySeo.cta.button
                  : `Poptat ${product.buildingType.toLowerCase()}`}
            <ArrowRight size={16} />
          </a>
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-4">
                Mohlo by vás zajímat
              </h2>
              <ul className="space-y-3">
                {(product.path === "/altany"
                  ? related.filter((article) =>
                      [
                        "jak-vybrat-dreveny-altan",
                        "dreveny-altan-umisteni-kotveni-zastreseni",
                        "altan-jako-venkovni-jidelna",
                      ].includes(article.slug),
                    )
                  : related.slice(0, 3)
                ).map((article) => (
                  <li key={article.slug}>
                    <a href={pageHref(`/blog/${article.slug}`)} className="text-[#d8a876] underline underline-offset-4">
                      {article.h1}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {product.path === "/altany" && (
            <div className="mt-14">
              <h2 className="text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-4">
                Související služby
              </h2>
              <ul className="space-y-3">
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
                  <a href={pageHref("/chaty")} className="text-[#d8a876] underline underline-offset-4">
                    Dřevěné chaty s obkladem
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
