import { articles } from "./articles";
import { gardenPath, gardenSeo } from "./garden";
import { materialsSeo } from "../pages/MaterialsPage";
import { processSeo } from "../pages/ProcessPage";
import { recenzeSeo } from "../pages/RecenzePage";
import { productByPath, productPages, type ProductPageData } from "./products";
import type { Article } from "./articles";
import { absolutePageUrl, normalizePath, pageHref, seo } from "../site.config";

export type ResolvedPage =
  | { kind: "home" }
  | { kind: "privacy" }
  | { kind: "recenze" }
  | { kind: "garden" }
  | { kind: "galerie" }
  | { kind: "materials" }
  | { kind: "process" }
  | { kind: "pergoly" }
  | { kind: "srubRedirect" }
  | { kind: "product"; product: ProductPageData }
  | { kind: "blog" }
  | { kind: "article"; article: Article }
  | { kind: "notFound" };

export function resolvePage(pathname: string): ResolvedPage {
  const path = normalizePath(pathname);
  if (path === "/" || path === "") return { kind: "home" };
  if (path === "/ochrana-osobnich-udaju") return { kind: "privacy" };
  if (path === "/recenze") return { kind: "recenze" };
  if (path === gardenPath) return { kind: "garden" };
  if (path === "/galerie") return { kind: "galerie" };
  if (path === "/materialy") return { kind: "materials" };
  if (path === "/spoluprace") return { kind: "process" };
  if (path === "/pergoly") return { kind: "pergoly" };
  if (path === "/srub") return { kind: "srubRedirect" };
  if (path === "/blog") return { kind: "blog" };
  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    const article = articles.find((item) => item.slug === slug);
    if (article) return { kind: "article", article };
    return { kind: "notFound" };
  }
  const product = productByPath(path);
  if (product) return { kind: "product", product };
  return { kind: "notFound" };
}

export function sitemapPaths(): { loc: string; lastmod?: string }[] {
  const paths = [
    "/",
    "/ochrana-osobnich-udaju",
    gardenPath,
    "/materialy",
    "/spoluprace",
    "/pergoly",
    ...productPages.map((product) => product.path).filter((path) => path !== "/srub"),
  ];
  const entries: { loc: string; lastmod?: string }[] = paths.map((path) => ({
    loc: absolutePageUrl(path),
  }));
  if (articles.length > 0) {
    entries.push({ loc: absolutePageUrl("/blog") });
    for (const article of articles) {
      entries.push({
        loc: absolutePageUrl(`/blog/${article.slug}`),
        lastmod: article.date,
      });
    }
  }
  return entries;
}

export function htmlRoutes(): { url: string; file: string; title: string; h1: string }[] {
  const routes = [
    {
      url: "/",
      file: "dist/index.html",
      title: seo.home.title,
      h1: "Tvoříme vaši vizi ve",
    },
    {
      url: pageHref("/ochrana-osobnich-udaju"),
      file: "dist/ochrana-osobnich-udaju/index.html",
      title: seo.privacy.title,
      h1: "Zásady ochrany osobních údajů",
    },
    {
      url: pageHref("/recenze"),
      file: "dist/recenze/index.html",
      title: recenzeSeo.title,
      h1: recenzeSeo.h1,
    },
    {
      url: pageHref(gardenPath),
      file: "dist/zahrada/index.html",
      title: gardenSeo.title,
      h1: gardenSeo.h1,
    },
    {
      url: pageHref("/galerie"),
      file: "dist/galerie/index.html",
      title: "Galerie realizací | DRAXOR",
      h1: "Galerie realizací",
    },
    {
      url: pageHref("/materialy"),
      file: "dist/materialy/index.html",
      title: materialsSeo.title,
      h1: materialsSeo.h1,
    },
    {
      url: pageHref("/spoluprace"),
      file: "dist/spoluprace/index.html",
      title: processSeo.title,
      h1: processSeo.h1,
    },
    {
      url: pageHref("/pergoly"),
      file: "dist/pergoly/index.html",
      title: seo.pergoly.title,
      h1: seo.pergoly.h1,
    },
    {
      url: pageHref("/srub"),
      file: "dist/srub/index.html",
      title: "Dřevěné chaty s obkladem | DRAXOR",
      h1: "Dřevěné chaty s obkladem",
    },
    ...productPages
      .filter((product) => product.path !== "/srub")
      .map((product) => ({
        url: pageHref(product.path),
        file: `dist${product.path}/index.html`,
        title: product.title,
        h1: product.h1,
      })),
    {
      url: pageHref("/blog"),
      file: "dist/blog/index.html",
      title: seo.blog.title,
      h1: seo.blog.h1,
    },
    ...articles.map((article) => ({
      url: pageHref(`/blog/${article.slug}`),
      file: `dist/blog/${article.slug}/index.html`,
      title: article.title,
      h1: article.h1,
    })),
    {
      url: "/404",
      file: "dist/404.html",
      title: seo.notFound.title,
      h1: "Stránka nenalezena",
    },
  ];
  return routes;
}
