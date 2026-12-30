import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const templatePath = path.join(root, "dist/index.html");
const template = fs.readFileSync(templatePath, "utf8");
const serverEntry = path.join(root, "dist-ssr/entry-server.js");
const { render, documentMeta, htmlRoutes, sitemapPaths, articles } = await import(pathToFileURL(serverEntry).href);

function escapeAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function applyMeta(html, meta) {
  const replaceAttr = (name, value) => {
    const pattern = new RegExp(`(data-seo="${name}"[^>]*content=")[^"]*(")`);
    const linkPattern = new RegExp(`(data-seo="${name}"[^>]*href=")[^"]*(")`);
    if (html.includes(`data-seo="${name}"`) && pattern.test(html)) {
      html = html.replace(pattern, `$1${escapeAttr(value)}$2`);
    } else if (linkPattern.test(html)) {
      html = html.replace(linkPattern, `$1${escapeAttr(value)}$2`);
    }
    return html;
  };

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = replaceAttr("description", meta.description);
  html = replaceAttr("canonical", meta.canonical);
  html = replaceAttr("robots", meta.robots);
  html = replaceAttr("og-url", meta.canonical);
  html = replaceAttr("og-title", meta.title);
  html = replaceAttr("og-description", meta.description);
  html = replaceAttr("twitter-title", meta.title);
  html = replaceAttr("twitter-description", meta.description);
  if (meta.ogImage) {
    html = replaceAttr("og-image", meta.ogImage);
    html = replaceAttr("twitter-image", meta.ogImage);
  }

  const jsonLdItems = !meta.jsonLd ? [] : Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd];
  const jsonLd = jsonLdItems
    .map(
      (item) =>
        `<script type="application/ld+json">${JSON.stringify(item).replaceAll("<", "\\u003c")}</script>`,
    )
    .join("\n");
  html = html.replace("<!--jsonld-->", jsonLd);

  const preloadItems = Array.isArray(meta.preloadHero)
    ? meta.preloadHero
    : meta.preloadHero
      ? [meta.preloadHero]
      : [];
  const preload = preloadItems
    .map((item) => {
      const media = item.media ? ` media="${escapeAttr(item.media)}"` : "";
      return `<link rel="preload" as="image"${media} href="${escapeAttr(item.href)}" type="image/avif" imagesrcset="${escapeAttr(item.imagesrcset)}" imagesizes="${escapeAttr(item.imagesizes)}" fetchpriority="high" />`;
    })
    .join("\n    ");
  html = html.replace("<!--hero-preload-->", preload);
  html = html.replace("<!--extra-head-->", meta.extraHead || "");
  return html;
}

const routes = htmlRoutes().map((route) => ({
  ...route,
  out: path.join(root, route.file),
}));

for (const route of routes) {
  const appHtml = render(route.url);
  const meta = documentMeta(route.url);
  let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  html = applyMeta(html, meta);
  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (!html.includes(route.title) || !html.includes(route.h1) || h1Count !== 1) {
    console.error(`Trasa ${route.url} nemá vlastní title nebo právě jedno H1 (${route.title} / ${route.h1}, h1=${h1Count}).`);
    process.exit(1);
  }
  const jsonLdItems = !meta.jsonLd ? [] : Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd];
  const faqLd = jsonLdItems.find((item) => item["@type"] === "FAQPage");
  if (faqLd) {
    const questions = faqLd.mainEntity ?? [];
    if (!questions.length) {
      console.error(`Trasa ${route.url} má prázdné FAQ.`);
      process.exit(1);
    }
    for (const question of questions) {
      if (!html.includes(question.name) || !html.includes(question.acceptedAnswer.text.slice(0, 40))) {
        console.error(`Trasa ${route.url} nevykreslila otázku: ${question.name}`);
        process.exit(1);
      }
    }
  }
  const routePathname = route.url.length > 1 && route.url.endsWith("/") ? route.url.slice(0, -1) : route.url;
  if (routePathname.startsWith("/blog/") && !jsonLdItems.some((item) => item["@type"] === "Article")) {
    console.error(`Článek ${route.url} nemá Article JSON-LD.`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(route.out), { recursive: true });
  fs.writeFileSync(route.out, html);
  console.log(`prerender ${route.url} → ${path.relative(root, route.out)} (${appHtml.length} znaků HTML)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths()
  .map((entry) => {
    const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : "";
    return `  <url><loc>${entry.loc}</loc>${lastmod}</url>`;
  })
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(root, "dist/sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(root, "dist/robots.txt"),
  "User-agent: *\nAllow: /\n\nSitemap: https://draxor.cz/sitemap.xml\n",
);
function routePath(url) {
  if (url.length > 1 && url.endsWith("/")) return url.slice(0, -1);
  return url;
}

const blogArticles = routes.filter((route) => routePath(route.url).startsWith("/blog/"));
const sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!sitemapLocs.includes("https://draxor.cz/chaty/")) {
  console.error("Sitemap neobsahuje https://draxor.cz/chaty/.");
  process.exit(1);
}
if (sitemapLocs.some((loc) => loc !== "https://draxor.cz/" && !loc.endsWith("/"))) {
  console.error("Sitemap má obsahovat jen URL s lomítkem na konci, kromě úvodu.");
  process.exit(1);
}
if (sitemapLocs.some((loc) => loc.includes("/galerie"))) {
  console.error("Galerie je přesměrování, do sitemap nepatří.");
  process.exit(1);
}
if (blogArticles.length === 0) {
  if (sitemap.includes("/blog")) {
    console.error("Prázdný blog nesmí být v sitemapě.");
    process.exit(1);
  }
} else if (
  !sitemapLocs.includes("https://draxor.cz/blog/") ||
  blogArticles.some((route) => !sitemapLocs.includes(`https://draxor.cz${routePath(route.url)}/`))
) {
  console.error("Sitemap neobsahuje blog nebo některý článek.");
  process.exit(1);
}
for (const article of articles) {
  const loc = `https://draxor.cz/blog/${article.slug}/`;
  if (!sitemap.includes(`<loc>${loc}</loc><lastmod>${article.date}</lastmod>`)) {
    console.error(`Sitemap nemá lastmod ${article.date} u ${loc}`);
    process.exit(1);
  }
}

const home = fs.readFileSync(path.join(root, "dist/index.html"), "utf8");
const privacy = fs.readFileSync(path.join(root, "dist/ochrana-osobnich-udaju/index.html"), "utf8");
const required = [
  ["úvod", home, "Tvoříme vaši vizi"],
  ["úvod", home, "Zásady ochrany osobních údajů"],
  ["úvod", home, "Lukáš Musil"],
  ["úvod", home, "13999508"],
  ["úvod", home, "application/ld+json"],
  ["zásady", privacy, "Zásady ochrany osobních údajů"],
  ["zásady", privacy, "Lukáš Musil"],
  ["zásady", privacy, "po dobu nezbytnou k vyřízení poptávky a následné komunikace"],
  ["zásady", privacy, "Formspree je zpracovatelem"],
  ["úvod", home, "Loga ke stažení"],
  ["úvod", home, "Stáhnout celý balíček (ZIP)"],
  ["úvod", home, "draxor-text-gold.svg"],
  ["úvod", home, "draxor-text-gold.png"],
  ["úvod", home, "Typ stavby"],
  ["úvod", home, "Obec stavby"],
  ["úvod", home, "Orientační rozpočet"],
  ["úvod", home, "Zjistěte, kolik bude stát váš projekt"],
  ["úvod", home, "Odeslat nezávaznou poptávku"],
  ["úvod", home, "Dřevěná chata s obkladem"],
  ["úvod", home, "Dřevěný strop a podlaha"],
  ["úvod", home, "Nechci uvádět / orientačně"],
  ["úvod", home, "Spočítat moji chatu"],
  ["úvod", home, "Poptat terasu"],
  ["úvod", home, "Poptat pergolu"],
  ["úvod", home, "Poptat altán"],
  ["úvod", home, "Poptat zahradní práce"],
  ["úvod", home, "Poptat návrh zahrady"],
  ["úvod", home, "Poptat strop a podlahu"],
  ["úvod", home, "Poptat akustické panely"],
  ["úvod", home, "Garáž 60 m²"],
  ["úvod", home, "Poptat garáž"],
  ["úvod", home, "Střechy"],
  ["úvod", home, "Markýzy a stínění"],
  ["úvod", home, "Sendvičové panely PUR a PIR"],
  ["úvod", home, "Dřevěné fasády a obklady"],
  ["úvod", home, "Terasová prkna"],
  ["úvod", home, "Dřevěné ploty a brány"],
  ["úvod", home, "Oplechování"],
  ["úvod", home, "Ocelová zábradlí"],
  ["úvod", home, "Brány a vrata"],
  ["úvod", home, "Kovové konstrukce na pergoly"],
  ["úvod", home, "Dřevěné stropy"],
  ["úvod", home, "Dřevěné podlahy"],
  ["úvod", home, "Poptat střechy"],
  ["úvod", home, "Poptat dřevěné stropy"],
  ["úvod", home, "Poptat dřevěné podlahy"],
  ["úvod", home, "two-by-four"],
  ["úvod", home, "Thermowood"],
  ["úvod", home, "Zavolat"],
];

for (const [label, html, needle] of required) {
  if (!html.includes(needle)) {
    console.error(`V prerenderu „${label}“ chybí: ${needle}`);
    process.exit(1);
  }
}

if (
  home.includes("draxor-text-white") ||
  home.includes("draxor-text-black") ||
  home.includes("draxor-strecha") ||
  home.includes("draxor-ikona") ||
  home.includes("logo-zlate") ||
  home.includes("logo-svetle") ||
  home.includes("logo-tmave") ||
  home.includes("logo-ikona")
) {
  console.error("Patička má nabízet jen zlatý nápis DRAXOR.");
  process.exit(1);
}
if (home.includes("Nad 5 000 000 Kč") || home.includes(">Srub</option>") || home.includes("Lokalita stavby")) {
  console.error("Formulář má mít nové volby typu stavby, obce a rozpočtu.");
  process.exit(1);
}
if (!home.includes('href="/"') || home.includes('href="#loga"') || home.includes('href="/#loga"')) {
  console.error("Logo v hlavičce má vést na úvodní stránku.");
  process.exit(1);
}

const homeMeta = documentMeta("/");
const blogIndex = fs.readFileSync(path.join(root, "dist/blog/index.html"), "utf8");
if (homeMeta.showBlog) {
  if (!blogIndex.includes("Blog")) {
    console.error("showBlog je zapnuté, ale stránka /blog v HTML chybí.");
    process.exit(1);
  }
} else if (home.includes("Z našeho blogu") || blogIndex.includes("Číst článek")) {
  console.error("Blog má být skrytý, dokud není showBlog zapnuté.");
  process.exit(1);
}
if (homeMeta.hasPrices) {
  if (!home.includes("Cena od")) {
    console.error("Vyplněná cena se v HTML neobjevila.");
    process.exit(1);
  }
} else if (home.includes("Cena od")) {
  console.error("Cena se nesmí vypsat, dokud není v productPrices vyplněná.");
  process.exit(1);
}

const googleVerificationTag =
  '<meta name="google-site-verification" content="YNWUaKvkK9oNrjp3PTRLnifsecp-HhG2qrwIAZo1Evk" />';
if (homeMeta.googleVerification) {
  if (!home.includes(googleVerificationTag)) {
    console.error("Chybí přesný meta tag Google Search Console.");
    process.exit(1);
  }
  if (home.includes("seznam-wmt")) {
    console.error("Slot Seznamu má zůstat prázdný.");
    process.exit(1);
  }
} else if (home.includes("google-site-verification")) {
  console.error("Ověření Search Console se vložilo, přestože je prázdné.");
  process.exit(1);
}
if (homeMeta.analyticsEnabled) {
  if (!privacy.includes("Návštěvnost webu")) {
    console.error("Zapnutá analytika musí být v zásadách.");
    process.exit(1);
  }
} else if (privacy.includes("Návštěvnost webu") || home.includes("gc.zgo.at") || home.includes("plausible.io/js")) {
  console.error("Vypnutá analytika se nesmí objevit na webu ani v zásadách.");
  process.exit(1);
}

if (home.includes("Poptávka byla úspěšně odeslána")) {
  console.error("Úvodní HTML nesmí před odesláním hlásit úspěch formuláře.");
  process.exit(1);
}

function walk(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

const marker = "[DOPL" + "NIT";
for (const file of walk(path.join(root, "dist"))) {
  if (!/\.(html|js|css|txt|xml|json|svg)$/.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  if (text.includes(marker)) {
    console.error(`V buildu je nepublikovaný zástupný text: ${path.relative(root, file)}`);
    process.exit(1);
  }
}
if (home.includes("Zastavte se na kávu") || home.includes("Cena od")) {
  console.error("Úvod nesmí zvát na návštěvu provozovny ani vypisovat cenu.");
  process.exit(1);
}

const jsonLdMatch = home.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
if (!jsonLdMatch) {
  console.error("V úvodu chybí JSON-LD.");
  process.exit(1);
}
const jsonLd = JSON.parse(jsonLdMatch[1]);
if (jsonLd["@type"] !== "HomeAndConstructionBusiness" || jsonLd.name !== "DRAXOR") {
  console.error("JSON-LD musí být HomeAndConstructionBusiness se jménem DRAXOR.");
  process.exit(1);
}
if (jsonLd.legalName !== "Lukáš Musil" || jsonLd.identifier?.value !== "13999508") {
  console.error("JSON-LD neobsahuje legalName nebo IČO.");
  process.exit(1);
}
if (jsonLd.address || jsonLd.telephone !== "+420732527871") {
  console.error("JSON-LD nesmí mít ulici a musí mít telefon.");
  process.exit(1);
}
const areas = JSON.stringify(jsonLd.areaServed || {});
if (!areas.includes("Brno") || !areas.includes("Jihomoravský kraj")) {
  console.error("JSON-LD nemá oblast Brno a Jihomoravský kraj.");
  process.exit(1);
}

const cabinPriceLabels = ["od 625 000 Kč", "od 1 000 000 Kč", "od 1 500 000 Kč"];
const cabinTitles = ["Chata 25 m²", "Chata 40 m²", "Chata 60 m²"];
const homeCabinPriceLabels = ["od 625 000 Kč", "od 1 000 000 Kč", "od 1 500 000 Kč"];
const homeCabinTitles = ["Chata 25 m²", "Chata 40 m²", "Chata 60 m²"];
const cabinNote = "Přesnou cenu spočítáme podle materiálů, provedení a vašeho pozemku.";
const chaty = fs.readFileSync(path.join(root, "dist/chaty/index.html"), "utf8");
for (const needle of [
  ...cabinTitles,
  ...cabinPriceLabels,
  cabinNote,
  "základní provedení",
  "bez základové desky",
  "Poptat moji chatu",
  'href="#poptavka"',
  "Dřevěné chaty s obkladem",
  "Dřevěná chata na míru od 625 000 Kč",
  "Zavolat",
]) {
  if (!chaty.includes(needle)) {
    console.error(`Stránka /chaty neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (chaty.includes("s DPH") || chaty.includes("bez DPH") || chaty.includes("highPrice")) {
  console.error("Stránka /chaty nesmí uvádět DPH ani horní cenu.");
  process.exit(1);
}
const chatyLd = [...chaty.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((match) =>
  JSON.parse(match[1]),
);
const cabinProducts = chatyLd.filter((item) => item["@type"] === "Product");
if (cabinProducts.length !== 3) {
  console.error(`Stránka /chaty má mít 3 Product JSON-LD, má ${cabinProducts.length}.`);
  process.exit(1);
}
const expectedPrices = [625000, 1000000, 1500000];
const seenPrices = cabinProducts.map((item) => item.offers?.price).sort((a, b) => a - b);
const seenLow = cabinProducts.map((item) => item.offers?.lowPrice).sort((a, b) => a - b);
if (
  seenPrices.join(",") !== expectedPrices.join(",") ||
  seenLow.join(",") !== expectedPrices.join(",") ||
  cabinProducts.some(
    (item) =>
      item.offers?.priceCurrency !== "CZK" ||
      item.offers?.["@type"] !== "Offer" ||
      item.brand?.["@type"] !== "Brand" ||
      item.brand?.name !== "DRAXOR" ||
      item.offers?.highPrice != null ||
      item.address ||
      item.offers?.address,
  )
) {
  console.error("Product JSON-LD chat nemá schválené ceny od, měnu CZK nebo značku DRAXOR.");
  process.exit(1);
}
const served = JSON.stringify(cabinProducts.map((item) => item.areaServed));
if (!served.includes("Brno a okolí") || !served.includes("Jihomoravský kraj")) {
  console.error("Product JSON-LD nemá oblast Brno a okolí a Jihomoravský kraj.");
  process.exit(1);
}
if (!chatyLd.some((item) => item["@type"] === "FAQPage")) {
  console.error("Stránka /chaty nemá FAQ JSON-LD.");
  process.exit(1);
}
for (const needle of [...homeCabinTitles, ...homeCabinPriceLabels, cabinNote, "základní provedení", "bez základové desky", 'href="/chaty/"', "Všechny chaty"]) {
  if (!home.includes(needle)) {
    console.error(`Úvodní sekce chat neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (!home.includes("Chata 60 m²") || !home.includes("od 1 500 000 Kč")) {
  console.error("Úvod má ukazovat všechny tři orientační příklady chat včetně 60 m².");
  process.exit(1);
}
if (!home.includes("Garáž 60 m²") || !home.includes("Poptat garáž") || home.includes("Další stavby")) {
  console.error("Úvodní kategorie Stavby má mít garáž ve stejném posuvu jako chaty, bez další sekce.");
  process.exit(1);
}
if (chaty.includes("Garáž 60 m²") || chaty.includes("Poptat garáž")) {
  console.error("Stránka /chaty nemá obsahovat garáž.");
  process.exit(1);
}
if (home.includes("s DPH") || home.includes("bez DPH") || home.includes("highPrice")) {
  console.error("Úvod nesmí uvádět DPH ani horní cenu chat.");
  process.exit(1);
}
const cabinCatalogPhrases = ["tři velikosti", "Tři velikosti", "třech velikostech", "tři druhy", "tři varianty", "tři typy", "výchozí velikosti"];
for (const phrase of cabinCatalogPhrases) {
  if (home.includes(phrase) || chaty.includes(phrase)) {
    console.error(`Text nesmí nabízet chaty jako uzavřenou řadu: ${phrase}`);
    process.exit(1);
  }
}
if (!home.includes("jakoukoliv chatu na zakázku") || !chaty.includes("jakoukoliv chatu na zakázku")) {
  console.error("Chybí věta, že stavíme jakoukoliv chatu na zakázku.");
  process.exit(1);
}
if (!home.includes('id="drevene-chaty"') || !home.includes('href="/a-frame-chata/"')) {
  console.error("Úvod má mít chaty v produktech a odkazy na ostatní stavby mají zůstat dostupné.");
  process.exit(1);
}
if (home.includes("Designová A-frame chata Alpin</a>") || home.includes("Moderní srubový dům Harmonie</a>") || home.includes("Moderní dřevostavba na míru</a>")) {
  console.error("Úvodní kategorie Stavby má ukazovat chaty, ne staré karty A-frame, srubu a dřevostavby.");
  process.exit(1);
}
if (
  !home.includes("Terasy") ||
  !home.includes("Pergoly") ||
  !home.includes("Zahradní práce") ||
  !home.includes("Altány") ||
  !home.includes("Zahradní architektura") ||
  !home.includes("Cena na zakázku") ||
  !home.includes("#poptavka")
) {
  console.error("Úvodní kategorie Exteriér nemá všech pět karet s cenou na zakázku a poptávkou.");
  process.exit(1);
}
if (!home.includes("Dřevěný strop a podlaha") || !home.includes("Akustické panely") || !home.includes('href="/akusticke-panely/"')) {
  console.error("Úvodní kategorie Interiér nemá strop, podlahu a akustické panely.");
  process.exit(1);
}
if (
  !home.includes("Garáž 60 m²") ||
  !home.includes("Střechy") ||
  !home.includes("Markýzy a stínění") ||
  !home.includes("Sendvičové panely PUR a PIR") ||
  !home.includes("Dřevěné fasády a obklady") ||
  !home.includes("Terasová prkna") ||
  !home.includes("Dřevěné ploty a brány") ||
  !home.includes("Oplechování") ||
  !home.includes("Ocelová zábradlí") ||
  !home.includes("Brány a vrata") ||
  !home.includes("Kovové konstrukce na pergoly") ||
  !home.includes("Dřevěné stropy") ||
  !home.includes("Dřevěné podlahy") ||
  !home.includes("data-catalog-card")
) {
  console.error("Úvodní katalog nemá 13 nových produktů bez fotek.");
  process.exit(1);
}
if (!home.includes("Celý Exteriér (altány, zahradní architektura a práce)")) {
  console.error("Úvod nemá odkaz na celý Exteriér.");
  process.exit(1);
}
if (!home.includes("Předchozí položka") || !home.includes("Další položka") || !home.includes("product-loop-scroller")) {
  console.error("Úvodní produkty nemají šipky a nekonečný vodorovný posuv.");
  process.exit(1);
}
if (home.includes("Nezávazná poptávka") && !home.includes("Spočítat moji chatu")) {
  console.error("Karty produktů mají mít konkrétní výzvy k poptávce.");
  process.exit(1);
}

const clientJs = fs
  .readdirSync(path.join(root, "dist/assets"))
  .filter((name) => name.endsWith(".js"))
  .map((name) => fs.readFileSync(path.join(root, "dist/assets", name), "utf8"))
  .join("\n");
if (!clientJs.includes('formspreeId:"mwloonzl"') || !clientJs.includes("https://formspree.io/f/")) {
  console.error("Klient neposílá poptávku na https://formspree.io/f/mwloonzl.");
  process.exit(1);
}
if (!clientJs.includes('Accept:"application/json"')) {
  console.error("Klient neposílá hlavičku Accept: application/json.");
  process.exit(1);
}
if (
  !clientJs.includes("typ_stavby") ||
  !clientJs.includes("lokalita_stavby") ||
  !clientJs.includes("obec") ||
  !clientJs.includes("orientacni_rozpocet")
) {
  console.error("Formulář neposílá typ stavby, obec nebo rozpočet.");
  process.exit(1);
}
if (!clientJs.includes(".ok")) {
  console.error("Klient neukazuje úspěch jen při odpovědi 2xx.");
  process.exit(1);
}

if (!fs.existsSync(path.join(root, "dist/CNAME"))) {
  console.error("V dist chybí CNAME. Nasazení na draxor.cz by přišlo o vlastní doménu.");
  process.exit(1);
}

const gardenHtml = fs.readFileSync(path.join(root, "dist/zahrada/index.html"), "utf8");
const gardenWorkHtml = fs.readFileSync(path.join(root, "dist/zahradni-prace/index.html"), "utf8");
for (const needle of ["Exteriér", "Terasy", "Pergoly", "Zahradní práce", "Zahradní architektura", "Altány", 'href="/terasy/"', 'href="/bioklimaticke-pergoly/"', 'href="/zahradni-prace/"', 'href="/altany/"', "Terasa, pergola a zahrada od jedné firmy", "Popsat svůj záměr", 'href="#poptavka"', "Zavolat"]) {
  if (!gardenHtml.includes(needle)) {
    console.error(`Stránka /zahrada neobsahuje: ${needle}`);
    process.exit(1);
  }
}
const terasyHtml = fs.readFileSync(path.join(root, "dist/terasy/index.html"), "utf8");
const pergolyHtml = fs.readFileSync(path.join(root, "dist/bioklimaticke-pergoly/index.html"), "utf8");
for (const needle of ["Terasa k domu i bazénu na míru", "Poptat terasu", "Dřevo × WPC", 'href="#poptavka"', "Zavolat", "Cena na zakázku"]) {
  if (!terasyHtml.includes(needle)) {
    console.error(`Stránka /terasy neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (terasyHtml.includes("Kč") && /od \d/.test(terasyHtml)) {
  console.error("Stránka /terasy nesmí uvádět číselnou cenu od.");
  process.exit(1);
}
for (const needle of ["Bioklimatická pergola na míru", "Poptat pergolu", "K domu", "K chatě", "K terase", 'href="#poptavka"', "Zavolat"]) {
  if (!pergolyHtml.includes(needle)) {
    console.error(`Stránka /bioklimaticke-pergoly neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (pergolyHtml.includes("Vydrží pergola sníh a vítr?") || pergolyHtml.includes("ochrání i před deštěm")) {
  console.error("Stránka /bioklimaticke-pergoly nesmí slibovat neověřené vlastnosti vůči dešti, větru nebo sněhu.");
  process.exit(1);
}
for (const needle of ["Exteriér", "Terasy", "Pergoly", 'href="/terasy/"', 'href="/bioklimaticke-pergoly/"', 'href="/zahrada/"']) {
  if (!home.includes(needle)) {
    console.error(`Úvod neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (!home.includes('href="/zahrada/"')) {
  console.error("Úvod nemá odkaz na /zahrada.");
  process.exit(1);
}
if (!home.includes(">Stavby<") || home.includes(">Chaty</button>")) {
  console.error("Filtr Produkty má mít záložku Stavby, ne Chaty.");
  process.exit(1);
}
if (!sitemap.includes("<loc>https://draxor.cz/zahrada/</loc>") || !sitemap.includes("<loc>https://draxor.cz/zahradni-prace/</loc>")) {
  console.error("Sitemap neobsahuje /zahrada nebo /zahradni-prace.");
  process.exit(1);
}
if (!sitemap.includes("<loc>https://draxor.cz/materialy/</loc>") || !sitemap.includes("<loc>https://draxor.cz/spoluprace/</loc>")) {
  console.error("Sitemap neobsahuje /materialy nebo /spoluprace.");
  process.exit(1);
}
const materialsHtml = fs.readFileSync(path.join(root, "dist/materialy/index.html"), "utf8");
const processHtml = fs.readFileSync(path.join(root, "dist/spoluprace/index.html"), "utf8");
if (!materialsHtml.includes("Prémiové materiály") || !home.includes('href="/materialy/"')) {
  console.error("Chybí stránka /materialy nebo odkaz z úvodu.");
  process.exit(1);
}
if (!processHtml.includes("Jak spolupráce probíhá") || !home.includes('href="/spoluprace/"')) {
  console.error("Chybí stránka /spoluprace nebo odkaz z úvodu.");
  process.exit(1);
}
if (home.includes("Prémiové materiály") || home.includes("Termíny upřesníme v nabídce") || home.includes("Severské dřevo a krovy")) {
  console.error("Úvod nemá obsahovat dlouhé sekce Materiály ani Spolupráce.");
  process.exit(1);
}
for (const needle of ["Zahradní práce", "Cena na zakázku", 'href="/#poptavka"', "Brně a okolí", "Jihomoravském kraji"]) {
  if (!gardenWorkHtml.includes(needle)) {
    console.error(`Stránka /zahradni-prace neobsahuje: ${needle}`);
    process.exit(1);
  }
}
if (gardenWorkHtml.includes("Kč")) {
  console.error("Stránka /zahradni-prace nesmí uvádět číselnou cenu.");
  process.exit(1);
}

function isFilePath(pathname) {
  const last = pathname.replace(/\/+$/, "").split("/").pop() ?? "";
  return last.includes(".");
}

function subpageWithoutSlash(href) {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const path = href.split("?")[0].split("#")[0];
  if (!path || path === "/") return false;
  if (isFilePath(path)) return false;
  return !path.endsWith("/");
}

const galerieHtml = fs.readFileSync(path.join(root, "dist/galerie/index.html"), "utf8");
if (!galerieHtml.includes('content="noindex, follow"')) {
  console.error("Galerie má být noindex, protože jen přesměrovává na Instagram sekci.");
  process.exit(1);
}
if (!galerieHtml.includes('rel="canonical" href="https://draxor.cz/galerie/"')) {
  console.error("Galerie má mít kanonickou URL s lomítkem.");
  process.exit(1);
}

for (const file of walk(path.join(root, "dist"))) {
  if (!file.endsWith(".html")) continue;
  const html = fs.readFileSync(file, "utf8");
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  if (canonical && canonical !== "https://draxor.cz/" && !canonical.endsWith("/")) {
    console.error(`Kanonická URL bez lomítka v ${path.relative(root, file)}: ${canonical}`);
    process.exit(1);
  }
  const ogUrl = html.match(/property="og:url" content="([^"]+)"/)?.[1] ?? "";
  if (ogUrl && ogUrl !== "https://draxor.cz/" && !ogUrl.endsWith("/")) {
    console.error(`og:url bez lomítka v ${path.relative(root, file)}: ${ogUrl}`);
    process.exit(1);
  }
  for (const href of html.matchAll(/href="(\/[^"]*)"/g)) {
    if (subpageWithoutSlash(href[1])) {
      console.error(`Interní odkaz bez lomítka v ${path.relative(root, file)}: ${href[1]}`);
      process.exit(1);
    }
  }
  for (const block of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) {
    for (const url of block[1].matchAll(/https:\/\/draxor\.cz[^"\\]*/g)) {
      const pageUrl = url[0].split("#")[0];
      if (pageUrl !== "https://draxor.cz/" && !isFilePath(pageUrl.replace("https://draxor.cz", "")) && !pageUrl.endsWith("/")) {
        console.error(`JSON-LD URL bez lomítka v ${path.relative(root, file)}: ${url[0]}`);
        process.exit(1);
      }
    }
  }
}

if (!home.includes('href="/#poptavka"') && !fs.readFileSync(path.join(root, "dist/materialy/index.html"), "utf8").includes('href="/#poptavka"')) {
  console.error("Kotvy na úvodní poptávku musí zůstat ve tvaru /#poptavka.");
  process.exit(1);
}
