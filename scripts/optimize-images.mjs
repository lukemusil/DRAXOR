import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDir = path.join(root, "src/assets/images");
const outDir = path.join(root, "public/images");

const jobs = [
  { key: "hero", file: "aframe_cabin_hero_1792270806419.jpg" },
  { key: "heroJezero", file: "aframe_jezero_mlha.jpg" },
  {
    key: "heroAframeDesktop",
    file: "hero-aframe-close-desktop-2560.jpg",
    widths: [1280, 1920, 2560],
    avif: { quality: 86, effort: 5, chromaSubsampling: "4:4:4" },
    webp: { quality: 90, smartSubsample: false },
    jpeg: { quality: 90, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" },
  },
  {
    key: "heroAframeMobile",
    file: "hero-aframe-close-mobile-1440.jpg",
    widths: [720, 1080, 1440],
    avif: { quality: 86, effort: 5, chromaSubsampling: "4:4:4" },
    webp: { quality: 90, smartSubsample: false },
    jpeg: { quality: 90, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" },
  },
  { key: "aframe", file: "aframe_cabin_50m2_1792420411215.jpg" },
  { key: "srub", file: "modern_srub_50m2_1792420411532.jpg" },
  { key: "timberHouse", file: "modern_timber_house_1788274013170.jpg" },
  { key: "acoustic", file: "acoustic_wood_panels_1788273959651.jpg" },
  { key: "pergola", file: "aluminum_pergola_1787994901750.jpg" },
  { key: "roof", file: "timber_cottage_roof_1788273742830.jpg" },
  { key: "brushed", file: "brushed_wood_texture_1788273998324.jpg" },
  { key: "wood", file: "wood_construction_1787995128643.jpg" },
  { key: "stropCelkovy", file: "strop_celkovy_pohled.png" },
  { key: "stropKrokve", file: "strop_priznane_krokve.png" },
  { key: "stropHreben", file: "strop_detail_hreben.png" },
  { key: "chata25", file: "chata-25m2-v2.png" },
  { key: "chata40", file: "chata-40m2-v2.png" },
  { key: "chata60", file: "chata-60m2-v2.png" },
  {
    key: "vizChata25",
    file: "assortment/01-chaty-25m2.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizChata40",
    file: "assortment/02-chaty-40m2.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizChata60",
    file: "assortment/03-chaty-60m2.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizGaraz",
    file: "assortment/04-garaz-60m2.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizStrechy",
    file: "assortment/05-strechy-vizualizace-cista.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizPergoly",
    file: "assortment/06-pergoly-vizualizace-cista.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizAltany",
    file: "assortment/07-altany.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizMarkyzy",
    file: "assortment/08-markyzy-a-stineni.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizPanely",
    file: "assortment/09-sendvicove-panely-novy-cisty.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizAkustika",
    file: "assortment/10-akusticke-drevene-panely.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizStropy",
    file: "assortment/11-dreveny-strop-novy-cisty.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizPodlahy",
    file: "assortment/12-drevene-podlahy.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizFasady",
    file: "assortment/13-fasada-thermowood-svisle-cista.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizTerasovaPrkna",
    file: "assortment/14-terasova-prkna-vizualizace-cista.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizPloty",
    file: "assortment/15-drevene-ploty-a-brany.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizOplechovani",
    file: "assortment/17-oplechovani.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizZabradli",
    file: "assortment/18-ocelova-zabradli.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizBrany",
    file: "assortment/19-brany-a-vrata.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
  {
    key: "vizKovPergoly",
    file: "assortment/20-kovove-konstrukce-na-pergoly.jpg",
    avif: { quality: 62, effort: 4 },
    webp: { quality: 80 },
    jpeg: { quality: 82, mozjpeg: true, progressive: true },
  },
];

const igJobs = [
  { key: "ig1", file: "ig/ig-1.jpg" },
  { key: "ig2", file: "ig/ig-2.jpg" },
  { key: "ig3", file: "ig/ig-3.jpg" },
  { key: "ig4", file: "ig/ig-4.jpg" },
  { key: "ig5", file: "ig/ig-5.jpg" },
];

const candidateWidths = [480, 768, 960, 1200, 1440];
const igOnly = process.argv.includes("--ig-only");
const heroAframeOnly = process.argv.includes("--hero-aframe-only");

function fmt(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} kB`;
}

if (!igOnly && !heroAframeOnly) {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
} else {
  fs.mkdirSync(outDir, { recursive: true });
}

const igOutDir = path.join(outDir, "ig");
if (!heroAframeOnly) {
  fs.rmSync(igOutDir, { recursive: true, force: true });
  fs.mkdirSync(igOutDir, { recursive: true });
}

const manifest = {};
const report = [];
let originalTotal = 0;
let generatedTotal = 0;
const generatedByFormat = { avif: 0, webp: 0, jpg: 0 };

async function processJob(job, destinationDir, publicPrefix) {
  const input = path.join(sourceDir, job.file);
  const originalBytes = fs.statSync(input).size;
  originalTotal += originalBytes;
  const meta = await sharp(input).metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  const widths = [
    ...new Set((job.widths ?? candidateWidths).filter((item) => item < width).concat(width)),
  ].sort((a, b) => a - b);
  const avifOptions = job.avif ?? { quality: 50, effort: 4 };
  const webpOptions = job.webp ?? { quality: 72 };
  const jpegOptions = job.jpeg ?? { quality: 72, mozjpeg: true, progressive: true };

  const asset = { width, height, avif: [], webp: [], jpg: [] };

  for (const target of widths) {
    const pipeline = sharp(input).rotate().resize({ width: target, withoutEnlargement: true });
    const base = `${job.key}-${target}`;

    const avifPath = path.join(destinationDir, `${base}.avif`);
    const webpPath = path.join(destinationDir, `${base}.webp`);
    const jpgPath = path.join(destinationDir, `${base}.jpg`);

    await pipeline.clone().avif(avifOptions).toFile(avifPath);
    await pipeline.clone().webp(webpOptions).toFile(webpPath);
    await pipeline.clone().jpeg(jpegOptions).toFile(jpgPath);

    for (const format of ["avif", "webp", "jpg"]) {
      const filePath = path.join(destinationDir, `${base}.${format}`);
      const bytes = fs.statSync(filePath).size;
      generatedTotal += bytes;
      generatedByFormat[format] += bytes;
      asset[format].push({ src: `${publicPrefix}/${base}.${format}`, width: target });
    }
  }

  manifest[job.key] = asset;
  const largestAvif = asset.avif[asset.avif.length - 1];
  const largestAvifBytes = fs.statSync(path.join(destinationDir, path.basename(largestAvif.src))).size;
  report.push({
    key: job.key,
    file: job.file,
    dimensions: `${width}×${height}`,
    original: originalBytes,
    variants: widths.join(", "),
    largestAvif: largestAvifBytes,
  });
}

if (heroAframeOnly) {
  for (const key of ["heroAframeDesktop", "heroAframeMobile"]) {
    const job = jobs.find((item) => item.key === key);
    if (!job) throw new Error(`Chybí úloha ${key}.`);
    await processJob(job, outDir, "/images");
  }
} else if (!igOnly) {
  for (const job of jobs) {
    await processJob(job, outDir, "/images");
  }
}

if (!heroAframeOnly) {
  for (const job of igJobs) {
    await processJob(job, igOutDir, "/images/ig");
  }
}

if (!igOnly && !heroAframeOnly) {
  const heroInput = path.join(sourceDir, "aframe_cabin_hero_1792270806419.jpg");
  await sharp(heroInput)
    .rotate()
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 76, mozjpeg: true })
    .toFile(path.join(root, "public/og-image.jpg"));

  const iconSvg = fs.readFileSync(path.join(root, "public/favicon.svg"));
  await sharp(iconSvg).resize(1024, 1024).png().toFile(path.join(root, "public/apple-touch-icon.png"));
}

const manifestPath = path.join(root, "src/image-manifest.ts");
let nextManifest = manifest;
if (igOnly || heroAframeOnly) {
  const current = fs.readFileSync(manifestPath, "utf8");
  const json = current.replace(/^[\s\S]*export const images = /, "").replace(/ as const;\s*$/, "");
  nextManifest = { ...JSON.parse(json), ...manifest };
}

const lines = [
  "/** Vygenerováno skriptem scripts/optimize-images.mjs. Neupravujte ručně. */",
  `export const images = ${JSON.stringify(nextManifest, null, 2)} as const;`,
  "",
];
fs.writeFileSync(manifestPath, lines.join("\n"));

const ogBytes = fs.existsSync(path.join(root, "public/og-image.jpg"))
  ? fs.statSync(path.join(root, "public/og-image.jpg")).size
  : 0;
const iconBytes = fs.existsSync(path.join(root, "public/apple-touch-icon.png"))
  ? fs.statSync(path.join(root, "public/apple-touch-icon.png")).size
  : 0;

console.log("\nPůvodní JPEG použité na stránce");
for (const row of report) {
  console.log(
    `${row.key.padEnd(12)} ${row.dimensions.padEnd(12)} ${fmt(row.original).padStart(10)}  → největší AVIF ${fmt(row.largestAvif).padStart(8)}  šířky ${row.variants}`,
  );
}
console.log(`\nSoučet původních JPEG: ${fmt(originalTotal)}`);
console.log(
  `Vygenerované varianty: ${fmt(generatedTotal)} (AVIF ${fmt(generatedByFormat.avif)}, WebP ${fmt(generatedByFormat.webp)}, JPEG ${fmt(generatedByFormat.jpg)})`,
);
console.log(`og-image.jpg ${fmt(ogBytes)}, apple-touch-icon.png ${fmt(iconBytes)}`);

fs.writeFileSync(
  path.join(root, "scripts/image-size-report.json"),
  JSON.stringify(
    {
      originalTotal,
      generatedTotal,
      generatedByFormat,
      ogBytes,
      iconBytes,
      rows: report,
    },
    null,
    2,
  ),
);
