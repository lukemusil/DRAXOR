import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { images } from "./image-manifest";
import { articles } from "./content/articles";
import { buildCabinProductsJsonLd, cabinsPath } from "./content/cabins";
import { gardenSeo } from "./content/garden";
import { materialsSeo } from "./pages/MaterialsPage";
import { processSeo } from "./pages/ProcessPage";
import { recenzeSeo } from "./pages/RecenzePage";
import { htmlRoutes, resolvePage, sitemapPaths } from "./content/routes";
import {
  absolutePageUrl,
  analyticsHeadHtml,
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildServiceJsonLd,
  businessId,
  canonicalUrl,
  enabledAnalytics,
  googleVerificationToken,
  normalizePath,
  priceFromLabel,
  productPrices,
  seo,
  seznamVerificationToken,
  siteConfig,
} from "./site.config";

export { articles, htmlRoutes, sitemapPaths };

export function render(url: string): string {
  const path = normalizePath(url);
  return renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  );
}

function faqJsonLd(page: { faqs: { q: string; a: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

function articleJsonLd(article: { title: string; description: string; h1: string; date: string; slug: string }) {
  const url = absolutePageUrl(`/blog/${article.slug}`);
  const featured = article.slug === "zemni-vruty-terasa-a-chata";
  return {
    "@context": "https://schema.org",
    "@type": featured ? "BlogPosting" : "Article",
    headline: article.h1,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: url,
    url,
    author: { "@type": "Organization", name: siteConfig.brandName },
    publisher: { "@id": businessId },
  };
}

const servicePages: Record<string, { name: string; serviceType: string }> = {
  "/chaty": { name: "Stavba dřevěných chat s obkladem", serviceType: "Dřevěné chaty s obkladem" },
  "/terasy": { name: "Stavba teras na míru", serviceType: "Dřevěné a WPC terasy" },
  "/pergoly": { name: "Stavba pergol na míru", serviceType: "Pergoly" },
  "/bioklimaticke-pergoly": { name: "Montáž bioklimatických pergol", serviceType: "Bioklimatické pergoly" },
  "/altany": { name: "Stavba dřevěných altánů", serviceType: "Dřevěné altány" },
  "/a-frame-chata": { name: "Stavba A-frame chaty", serviceType: "A-frame chata" },
  "/drevostavby": { name: "Stavba dřevostaveb na míru", serviceType: "Dřevostavby" },
  "/zahradni-prace": { name: "Zahradní práce a dřevěné prvky", serviceType: "Zahradní práce" },
  "/akusticke-panely": { name: "Montáž dřevěných akustických panelů", serviceType: "Akustické panely" },
};

export function documentMeta(url: string) {
  const path = normalizePath(url);
  const page = resolvePage(path);
  const product = page.kind === "product" ? page.product : null;
  const article = page.kind === "article" ? page.article : null;
  const meta =
    page.kind === "privacy"
      ? seo.privacy
      : page.kind === "recenze"
        ? { title: recenzeSeo.title, description: recenzeSeo.description }
      : page.kind === "home"
        ? seo.home
        : page.kind === "garden"
          ? { title: gardenSeo.title, description: gardenSeo.description }
          : page.kind === "galerie"
            ? {
                title: "Galerie realizací | DRAXOR",
                description: "Aktuální stavby DRAXOR z terénu na Instagramu @draxor.cz.",
              }
          : page.kind === "materials"
            ? { title: materialsSeo.title, description: materialsSeo.description }
          : page.kind === "process"
            ? { title: processSeo.title, description: processSeo.description }
          : page.kind === "pergoly"
            ? { title: seo.pergoly.title, description: seo.pergoly.description }
          : page.kind === "srubRedirect"
            ? { title: "Dřevěné chaty s obkladem | DRAXOR", description: seo.home.description }
          : product
            ? { title: product.title, description: product.description }
            : page.kind === "blog"
            ? {
                title: seo.blog.title,
                description:
                  articles.length === 0
                    ? "Články DRAXOR o chatách, terasách a dřevostavbách. Zatím je připravujeme."
                    : seo.blog.description,
              }
            : article
              ? { title: article.title, description: article.description }
              : seo.notFound;
  const canonical = page.kind === "srubRedirect" ? absolutePageUrl("/chaty") : canonicalUrl(path);

  const heroPreload = (
    hero: (typeof images)["heroAframeDesktop"] | (typeof images)["heroAframeMobile"],
    media: string,
  ) => ({
    href: hero.avif[hero.avif.length - 1]?.src ?? "/og-image.jpg",
    imagesrcset: hero.avif.map((variant) => `${variant.src} ${variant.width}w`).join(", "),
    imagesizes: "100vw",
    media,
  });
  const preload = [
    heroPreload(
      images.heroAframeDesktop,
      "(min-width: 1024px), (min-width: 768px) and (orientation: landscape)",
    ),
    heroPreload(
      images.heroAframeMobile,
      "(max-width: 767px), (max-width: 1023px) and (orientation: portrait)",
    ),
  ];

  const galleryImage = product?.gallery[0] ? images[product.gallery[0].image].jpg.at(-1)?.src : null;
  const ogImage = galleryImage ? `${siteConfig.siteUrl}${galleryImage}` : `${siteConfig.siteUrl}/og-image.jpg`;

  return {
    title: meta.title,
    description: meta.description,
    canonical,
    ogImage,
    robots:
      page.kind === "notFound" ||
      page.kind === "galerie" ||
      page.kind === "recenze" ||
      page.kind === "srubRedirect" ||
      (page.kind === "blog" && articles.length === 0)
        ? "noindex, follow"
        : "index, follow",
    jsonLd:
      page.kind === "home"
        ? buildLocalBusinessJsonLd()
        : page.kind === "srubRedirect"
          ? null
        : page.kind === "pergoly"
          ? [
              buildServiceJsonLd({ path: "/pergoly", ...servicePages["/pergoly"] }),
              faqJsonLd({
                faqs: [
                  {
                    q: "Kam pergolu umístit?",
                    a: "K domu, k chatě, k terase, nebo samostatně v zahradě. Umístění volíme podle slunce, provozu a pozemku.",
                  },
                  {
                    q: "Dřevo, hliník, nebo kovová konstrukce?",
                    a: "Dřevěná pergola, hliníková bioklimatická pergola i kovová konstrukce se liší provedením. Porovnáme je podle místa a podle toho, jak má pergola sloužit.",
                  },
                  {
                    q: "Co poslat do poptávky?",
                    a: "Přibližný rozměr, obec, fotku místa a zda má pergola navazovat na terasu nebo na dům.",
                  },
                ],
              }),
            ]
        : product
          ? [
              ...(servicePages[product.path]
                ? [buildServiceJsonLd({ path: product.path, ...servicePages[product.path] })]
                : []),
              ...(product.path === cabinsPath ? buildCabinProductsJsonLd() : []),
              faqJsonLd(product),
            ]
          : article
            ? [
                articleJsonLd(article),
                faqJsonLd(article),
                buildBreadcrumbJsonLd([
                  { name: "DRAXOR", path: "/" },
                  { name: "Blog", path: "/blog" },
                  { name: article.h1, path: `/blog/${article.slug}` },
                ]),
              ]
            : null,
    preloadHero: page.kind === "home" ? preload : null,
    extraHead: [
      googleVerificationToken()
        ? `<meta name="google-site-verification" content="${googleVerificationToken()}" />`
        : "",
      seznamVerificationToken()
        ? `<meta name="seznam-wmt" content="${seznamVerificationToken()}" />`
        : "",
      analyticsHeadHtml(),
      page.kind === "srubRedirect"
        ? `<meta http-equiv="refresh" content="0;url=https://draxor.cz/chaty/" />`
        : "",
    ]
      .filter(Boolean)
      .join("\n"),
    analyticsEnabled: Boolean(enabledAnalytics()),
    googleVerification: googleVerificationToken(),
    showBlog: siteConfig.showBlog,
    hasPrices: Object.keys(productPrices).some((id) => priceFromLabel(id) !== null),
  };
}
