/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ArrowRight,
  Instagram,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  CircleAlert,
  ShieldCheck,
  Download,
  ExternalLink,
} from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { CabinOffers } from "./components/CabinOffers";
import { CatalogCard } from "./components/CatalogCard";
import { ConfigValue } from "./components/ConfigValue";
import { ResponsiveImage } from "./components/ResponsiveImage";
import { images } from "./image-manifest";
import { articles } from "./content/articles";
import { catalogByCategory } from "./content/catalog";
import { gardenItems } from "./content/garden";
import { isConversionPath } from "./content/landings";
import { resolvePage } from "./content/routes";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { BlogArticle, BlogIndex } from "./pages/BlogPages";
import { ProductPage } from "./pages/ProductPage";
import { GardenCard, GardenPage } from "./pages/GardenPage";
import { GalerieRedirect } from "./pages/GalerieRedirect";
import { MaterialsPage } from "./pages/MaterialsPage";
import { ProcessPage } from "./pages/ProcessPage";
import { InstagramGrid } from "./components/InstagramGrid";
import { CarouselNav, InfiniteCarousel, type InfiniteCarouselHandle } from "./components/InfiniteCarousel";
import { InteriorCard, interiorItems } from "./components/InteriorCards";
import {
  budgetRanges,
  buildingTypes,
  formspreeEndpoint,
  normalizePath,
  routes,
  siteConfig,
} from "./site.config";

function sectionHref(onHome: boolean, id: string) {
  return onHome ? `#${id}` : `/#${id}`;
}

const filterTabClass = (active: boolean) =>
  `border-b pb-1 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
    active ? "border-[#d8a876] text-[#d8a876]" : "border-transparent text-[#b8aea2] hover:text-[#f5f2ed]"
  }`;

// --- Logo Component ---
const DraxorLogo = ({ className = "h-9 w-auto" }: { className?: string }) => (
  <svg
    viewBox="0 18 202 112"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`${className} flex-shrink-0 drop-shadow-[0_2px_10px_rgba(216,168,118,0.25)]`}
  >
    <polygon points="12,118 72,30 190,118 172,118 72,52 30,118" fill="#d8a876" />
  </svg>
);

// --- Layout Components ---
const Navbar = ({ onHome }: { onHome: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Produkty", id: "produkty" },
    { name: "Chaty", id: "chaty", href: "/chaty" },
    { name: "Materiály", id: "materialy", href: "/materialy" },
    { name: "Galerie", id: "galerie", href: "/galerie" },
    ...(siteConfig.showBlog && articles.length > 0 ? [{ name: "Blog", id: "blog", href: "/blog" }] : []),
    { name: "Poptávka", id: "poptavka" },
  ];

  return (
    <nav
      id="navbar"
      className={`site-header fixed top-0 z-50 w-full backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${isScrolled ? "is-scrolled" : ""}`}
    >
      <div className="hidden border-b border-white/8 md:block">
        <div className="container mx-auto flex items-center justify-between px-6 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#b8aea2]">
          <span>Brno a okolí</span>
          <span>Dřevostavby na zakázku</span>
        </div>
      </div>
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-3.5">
          <a
            href="/"
            title="DRAXOR – úvodní stránka"
            aria-label="DRAXOR, zpět na úvod"
            className="flex items-center space-x-3.5 group text-left"
            onClick={(event) => {
              if (!onHome) return;
              event.preventDefault();
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <DraxorLogo className="h-8 w-auto" />
            <span className="font-headline text-2xl font-black uppercase tracking-[0.18em] text-[#f5f2ed] transition-colors group-hover:text-[#d8a876] md:text-3xl">
              DRAXOR
            </span>
          </a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href ?? sectionHref(onHome, item.id)}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d6cec3] transition-colors hover:text-[#d8a876]"
            >
              {item.name}
            </a>
          ))}

          <a
            href={sectionHref(onHome, "poptavka")}
            className="bg-[#c59b6d] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#120e0b] transition-[color,background-color,transform,box-shadow] hover:bg-[#d8a876]"
          >
            Nezávazná poptávka
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          id="mobile-menu-toggle"
          aria-label="Menu"
          className="lg:hidden text-[#f5f2ed] p-2 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden flex flex-col space-y-5 border-t border-white/8 bg-black/88 px-6 py-8 backdrop-blur-xl"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href ?? sectionHref(onHome, item.id)}
                onClick={(event) => {
                  setMobileMenuOpen(false);
                  const href = item.href ?? sectionHref(onHome, item.id);
                  const hashIndex = href.indexOf("#");
                  if (hashIndex === -1) return;
                  if (!onHome && !href.startsWith("/#")) return;
                  event.preventDefault();
                  const id = href.slice(hashIndex + 1);
                  window.setTimeout(() => {
                    const target = document.getElementById(id);
                    if (!target) return;
                    window.history.replaceState(null, "", `#${id}`);
                    target.scrollIntoView();
                  }, 80);
                }}
                className="text-lg font-bold text-[#d6cec3] hover:text-[#d8a876] uppercase tracking-wider font-headline transition-colors"
              >
                {item.name}
              </a>
            ))}

            <div className="pt-2">
              <a
                href={sectionHref(onHome, "poptavka")}
                onClick={(event) => {
                  setMobileMenuOpen(false);
                  if (!onHome) return;
                  event.preventDefault();
                  window.setTimeout(() => {
                    const target = document.getElementById("poptavka");
                    if (!target) return;
                    window.history.replaceState(null, "", "#poptavka");
                    target.scrollIntoView();
                  }, 80);
                }}
                className="block text-center bg-[#c59b6d] text-[#120e0b] py-3 rounded-md font-bold uppercase tracking-wider text-xs"
              >
                Poptat nabídku
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HERO_DESKTOP_MEDIA = "(min-width: 1024px), (min-width: 768px) and (orientation: landscape)";

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black text-[#f5f2ed]">
      <div className="absolute inset-0">
        <ResponsiveImage
          image={images.heroAframeMobile}
          desktopImage={images.heroAframeDesktop}
          desktopMedia={HERO_DESKTOP_MEDIA}
          alt="Noční ilustrace A-frame chaty DRAXOR"
          sizes="100vw"
          priority
          pictureClassName="absolute inset-x-0 top-0 block h-[124%] w-full sm:h-[112%] lg:inset-0 lg:h-full"
          className="h-full w-full object-cover object-top lg:object-[78%_center] xl:object-[72%_center] 2xl:object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/82 via-black/52 to-black/18 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/48 lg:to-black/16" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 lg:from-black/42 lg:via-black/12 lg:to-black/28" />
      </div>

      <div className="hero-copy container relative z-10 mx-auto flex min-h-[100svh] flex-col justify-start px-6 pb-16 pt-36 sm:pt-40 lg:justify-center lg:pb-20 lg:pt-36">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d8a876] sm:tracking-[0.28em]">
          Dřevostavby na míru / Brno a okolí
        </p>
        <h1 className="hero-heading mt-3 w-full max-w-none font-headline text-5xl font-extrabold uppercase leading-[1.08] tracking-[-0.025em] text-[#fbf8f5] sm:mt-4 lg:mt-5 lg:max-w-[46rem] lg:text-[4.75rem] lg:leading-[1.06] lg:tracking-[-0.03em] xl:max-w-[54rem] xl:text-[5.75rem] 2xl:max-w-[62rem] 2xl:text-[6.5rem]">
          <span className="hero-line">Tvoříme vaši </span>
          <span className="hero-line">vizi ve dřevě </span>
          <span className="hero-line">a kovu</span>
        </h1>
        <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-[#d6cec3] sm:mt-5 sm:text-base lg:mt-6 lg:max-w-2xl lg:text-lg xl:max-w-2xl xl:text-xl 2xl:max-w-3xl 2xl:text-xl">
          Dřevěné chaty s obkladem v rámové konstrukci two-by-four, terasy a bioklimatické pergoly na míru v Brně a okolí. Chata 25 m² od 625 000 Kč bez základů.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 lg:mt-8 lg:gap-6">
          <a
            href="#poptavka"
            className="bg-[#c59b6d] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#120e0b] transition-colors hover:bg-[#d8a876] lg:px-7 lg:py-4"
          >
            Nezávazná poptávka
          </a>
          <a
            href="#produkty"
            className="border-b border-[#d8a876] pb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#f5f2ed] hover:text-[#d8a876]"
          >
            Prohlédnout produkty
          </a>
        </div>
      </div>

      <p className="absolute bottom-6 right-6 z-10 hidden text-[10px] uppercase tracking-[0.22em] text-[#d6cec3] md:block">
        Brno · Dřevostavby na zakázku
      </p>
    </section>
  );
};

const FeaturedProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const gardenCarouselRef = useRef<InfiniteCarouselHandle>(null);
  const interiorCarouselRef = useRef<InfiniteCarouselHandle>(null);
  const stavbyCatalogRef = useRef<InfiniteCarouselHandle>(null);
  const stavbyCatalog = catalogByCategory("Stavby");
  const exteriorCatalog = catalogByCategory("Exteriér");
  const interiorCatalog = catalogByCategory("Interiér");
  const categories = [
    { id: "all", label: "Vše" },
    { id: "Stavby", label: "Stavby" },
    { id: "Exteriér", label: "Exteriér" },
    { id: "Interiér", label: "Interiér" },
  ] as const;

  return (
    <section className="overflow-x-hidden bg-black py-16 text-[#f5f2ed] md:py-20" id="produkty">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex flex-col gap-6 border-b border-[#221c16] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d8a876]">
              Ukázka
            </span>
            <h2 className="font-headline text-4xl font-bold uppercase tracking-tight text-[#fbf8f5] md:text-5xl">
              Produkty
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={selectedCategory === category.id}
                className={filterTabClass(selectedCategory === category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {(selectedCategory === "all" || selectedCategory === "Stavby") && (
          <>
            <CabinOffers placement="home" />
            {stavbyCatalog.length > 0 && (
              <div className="mt-4">
                {stavbyCatalog.length === 1 ? (
                  <div className="catalog-single-card">
                    <CatalogCard item={stavbyCatalog[0]} eager />
                  </div>
                ) : (
                  <>
                    <div className="mb-8 flex justify-end">
                      <CarouselNav
                        onPrev={() => stavbyCatalogRef.current?.prev()}
                        onNext={() => stavbyCatalogRef.current?.next()}
                      />
                    </div>
                    <InfiniteCarousel ref={stavbyCatalogRef} label="Další stavby" gapClassName="gap-6" gap="1.5rem">
                      {stavbyCatalog.map((item) => (
                        <div key={item.id} className="h-full">
                          <CatalogCard item={item} eager />
                        </div>
                      ))}
                    </InfiniteCarousel>
                  </>
                )}
              </div>
            )}
          </>
        )}

        {(selectedCategory === "all" || selectedCategory === "Exteriér") && (
          <div className={selectedCategory === "all" ? "mt-16 border-t border-[#1f1914] pt-12" : ""} id="zahrada">
            <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Exteriér</span>
                <h3 className="mb-4 font-headline text-3xl font-bold uppercase tracking-tighter text-[#fbf8f5] md:text-4xl">
                  Terasy, pergoly a další prvky
                </h3>
                <p className="max-w-3xl text-base font-light leading-relaxed text-[#b8aea2] md:text-lg">
                  Terasy kolem bazénu, bioklimatické pergoly a další prvky k domu, chatě i zahradě. Cena je podle zakázky.
                </p>
              </div>
              <CarouselNav
                onPrev={() => gardenCarouselRef.current?.prev()}
                onNext={() => gardenCarouselRef.current?.next()}
              />
            </div>
            <InfiniteCarousel ref={gardenCarouselRef} label="Exteriér" gapClassName="gap-8" gap="2rem">
              {gardenItems.map((item) => (
                <div key={item.id} className="h-full">
                  <GardenCard item={item} imageSizes="(min-width: 768px) 42vw, 86vw" eager />
                </div>
              ))}
              {exteriorCatalog.map((item) => (
                <div key={item.id} className="h-full">
                  <CatalogCard item={item} eager />
                </div>
              ))}
            </InfiniteCarousel>
            <p className="mt-8">
              <a href="/zahrada" className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5eee6]">
                Celý Exteriér (altány, zahradní architektura a práce) →
              </a>
            </p>
          </div>
        )}

        {(selectedCategory === "all" || selectedCategory === "Interiér") && (
          <div id="interier" className={selectedCategory === "all" ? "mt-16 border-t border-[#1f1914] pt-12" : ""}>
            <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Interiér</span>
                <h3 className="mb-4 font-headline text-3xl font-bold uppercase tracking-tighter text-[#fbf8f5] md:text-4xl">
                  Strop, podlaha a akustika
                </h3>
                <p className="max-w-3xl text-base font-light leading-relaxed text-[#b8aea2] md:text-lg">
                  Dřevěný strop a podlaha z masivu a akustické panely na míru. Cena je podle zakázky.
                </p>
              </div>
              <CarouselNav
                onPrev={() => interiorCarouselRef.current?.prev()}
                onNext={() => interiorCarouselRef.current?.next()}
              />
            </div>
            <InfiniteCarousel ref={interiorCarouselRef} label="Interiér" gapClassName="gap-8" gap="2rem">
              {interiorItems.map((item) => (
                <div key={item.id} className="h-full">
                  <InteriorCard item={item} eager />
                </div>
              ))}
              {interiorCatalog.map((item) => (
                <div key={item.id} className="h-full">
                  <CatalogCard item={item} eager />
                </div>
              ))}
            </InfiniteCarousel>
          </div>
        )}
      </div>
    </section>
  );
};

const fieldClass =
  "w-full bg-[#121212] border border-[#221c16] rounded-md p-4 text-sm text-[#f5f2ed] placeholder-[#8f8274] focus:outline-none focus:border-[#c59b6d] focus:bg-[#181818] transition-colors";

const QuoteSection = ({ preferredType }: { preferredType: string }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    buildingType: preferredType,
    location: "",
    budget: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "mailto">("idle");

  useEffect(() => {
    if (!preferredType) return;
    setFormData((current) => ({ ...current, buildingType: preferredType }));
  }, [preferredType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const endpoint = formspreeEndpoint();
    const subject = `Poptávka DRAXOR – ${formData.name}`;
    const body = [
      `Jméno: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Telefon: ${formData.phone || "Neuvedeno"}`,
      `Typ stavby: ${formData.buildingType || "Neuvedeno"}`,
      `Obec stavby: ${formData.location || "Neuvedeno"}`,
      `Orientační rozpočet: ${formData.budget || "Neuvedeno"}`,
      "",
      "Zpráva k projektu:",
      formData.message,
    ].join("\n");

    if (!endpoint) {
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          typ_stavby: formData.buildingType,
          lokalita_stavby: formData.location,
          obec: formData.location,
          orientacni_rozpocet: formData.budget,
          _subject: subject,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        buildingType: "",
        location: "",
        budget: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="border-t border-white/8 bg-black py-16 text-[#f5f2ed] md:py-20" id="poptavka">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-[#0c0c0c] text-[#f5f2ed] rounded-lg p-8 md:p-16 relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] border border-[#221c16]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#c59b6d]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-[#c59b6d]/15 border border-[#c59b6d]/30 px-3.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider mb-4 text-[#ecd7be]">
                <ShieldCheck size={13} className="text-[#d8a876]" />
                <span>Nezávazná kalkulace na míru</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 font-headline uppercase leading-none text-[#fbf8f5]">
                Zjistěte, kolik bude stát váš projekt
              </h2>
              <p className="text-[#b8aea2] text-base md:text-lg mb-8 font-light leading-relaxed">
                Napište, co plánujete a kde má stavba stát. Ozveme se s nezávaznou kalkulací a možnostmi řešení.
              </p>

              <div className="space-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center space-x-4 p-4 rounded-xl border border-[#221c16] hover:border-[#c59b6d]/40 bg-[#121212] hover:bg-[#181818] transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1c1611] flex items-center justify-center text-[#d8a876] group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8f8274] block font-semibold">
                      Napište nám
                    </span>
                    <span className="text-sm font-medium text-[#f5f2ed]">{siteConfig.email}</span>
                  </div>
                </a>
                <a
                  href={`tel:${siteConfig.phoneTel}`}
                  className="flex items-center space-x-4 p-4 rounded-xl border border-[#221c16] hover:border-[#c59b6d]/40 bg-[#121212] hover:bg-[#181818] transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1c1611] flex items-center justify-center text-[#d8a876] group-hover:text-white transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8f8274] block font-semibold">
                      Zavolejte nám
                    </span>
                    <span className="text-sm font-medium text-[#f5f2ed]">{siteConfig.phoneDisplay}</span>
                  </div>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl border border-[#221c16] hover:border-[#c59b6d]/40 bg-[#121212] hover:bg-[#181818] transition-colors group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1c1611] flex items-center justify-center text-[#d8a876] group-hover:text-white transition-colors">
                    <Instagram size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8f8274] block font-semibold">
                      Instagram
                    </span>
                    <span className="text-sm font-medium text-[#f5f2ed]">{siteConfig.instagramHandle}</span>
                  </div>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  role="status"
                  className="bg-[#121212] border border-[#c59b6d]/40 rounded-2xl p-8 text-center space-y-3"
                >
                  <CheckCircle2 size={48} className="mx-auto text-[#d8a876]" />
                  <h3 className="text-xl font-bold font-headline text-[#fbf8f5]">Poptávka byla úspěšně odeslána</h3>
                  <p className="text-[#b8aea2] text-sm leading-relaxed">
                    Děkujeme za váš zájem. Ozveme se s kalkulací a možnostmi realizace.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#d8a876] hover:text-[#f5f2ed] underline underline-offset-4"
                  >
                    Odeslat další poptávku
                  </button>
                </motion.div>
              ) : (
                <>
                  {status === "error" && (
                    <div role="alert" className="bg-[#121212] border border-[#c59b6d]/40 rounded-xl p-4 text-sm text-[#ecd7be] space-y-2">
                      <p className="flex items-start gap-2 font-semibold text-[#fbf8f5]">
                        <CircleAlert size={18} className="mt-0.5 shrink-0 text-[#d8a876]" />
                        Poptávku se nepodařilo odeslat.
                      </p>
                      <p className="text-[#b8aea2] leading-relaxed">
                        Zkuste to prosím znovu, nebo napište na{" "}
                        <a className="text-[#d8a876] underline underline-offset-4" href={`mailto:${siteConfig.email}`}>
                          {siteConfig.email}
                        </a>{" "}
                        či zavolejte na{" "}
                        <a className="text-[#d8a876] underline underline-offset-4" href={`tel:${siteConfig.phoneTel}`}>
                          {siteConfig.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                  {status === "mailto" && (
                    <div role="status" className="bg-[#121212] border border-[#c59b6d]/40 rounded-xl p-4 text-sm space-y-2">
                      <p className="flex items-start gap-2 font-semibold text-[#fbf8f5]">
                        <Mail size={18} className="mt-0.5 shrink-0 text-[#d8a876]" />
                        Zpráva se z webu neodeslala.
                      </p>
                      <p className="text-[#b8aea2] leading-relaxed">
                        Otevřeli jsme e-mail ve vašem programu s předvyplněnou poptávkou. Je potřeba ji ještě ručně odeslat.
                        Když se e-mail neotevře, napište na{" "}
                        <a className="text-[#d8a876] underline underline-offset-4" href={`mailto:${siteConfig.email}`}>
                          {siteConfig.email}
                        </a>{" "}
                        nebo zavolejte na{" "}
                        <a className="text-[#d8a876] underline underline-offset-4" href={`tel:${siteConfig.phoneTel}`}>
                          {siteConfig.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  )}
                  <div>
                    <label htmlFor="quote-name" className="sr-only">
                      Jméno a příjmení
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Vaše jméno a příjmení *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="sr-only">
                      E-mail
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Váš e-mail *"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="sr-only">
                      Telefon
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Telefon (volitelné)"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-type" className="block text-[10px] uppercase tracking-widest text-[#d6cec3] font-semibold mb-1.5">
                      Typ stavby
                    </label>
                    <select
                      id="quote-type"
                      name="typ_stavby"
                      value={formData.buildingType}
                      onChange={(e) => setFormData({ ...formData, buildingType: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Vyberte typ</option>
                      {buildingTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-location" className="block text-[10px] uppercase tracking-widest text-[#d6cec3] font-semibold mb-1.5">
                      Obec stavby
                    </label>
                    <input
                      id="quote-location"
                      name="obec"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Např. Brno, Tišnov, Kuřim…"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-budget" className="block text-[10px] uppercase tracking-widest text-[#d6cec3] font-semibold mb-1.5">
                      Orientační rozpočet
                    </label>
                    <select
                      id="quote-budget"
                      name="orientacni_rozpocet"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="">Nechci uvádět / orientačně</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="quote-message" className="sr-only">
                      Zpráva
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      placeholder="Např. chata asi 40 m², máme pozemek u Tišnova, rádi bychom začali na jaře."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    aria-busy={status === "submitting"}
                    className="w-full bg-[#c59b6d] text-[#120e0b] hover:bg-[#d8a876] disabled:opacity-50 py-4 rounded-md font-bold text-sm uppercase tracking-widest transition-all flex items-center justify-center space-x-3 shadow-lg shadow-black/60 cursor-pointer"
                  >
                    <span>{status === "submitting" ? "Odesílám…" : "Odeslat nezávaznou poptávku"}</span>
                    <ArrowRight size={18} />
                  </button>
                  <p className="text-[11px] leading-relaxed text-[#8f8274]">
                    Odesláním berete na vědomí zpracování jména, e-mailu, telefonu, typu stavby, obce stavby, případného
                    rozpočtu a textu zprávy za účelem vyřízení poptávky. Více v{" "}
                    <a href={routes.privacy} className="text-[#d8a876] underline underline-offset-4">
                      Zásadách ochrany osobních údajů
                    </a>
                    .
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const logoLinkClass =
  "inline-flex items-center gap-1 rounded-md bg-[#c59b6d] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]";

const LogoFileLinks = ({ hrefBase, downloadBase }: { hrefBase: string; downloadBase: string }) => (
  <div className="mt-2 flex gap-2">
    <a className={logoLinkClass} href={`${hrefBase}.svg`} download={`${downloadBase}.svg`}>
      <Download size={12} />
      SVG
    </a>
    <a className={logoLinkClass} href={`${hrefBase}.png`} download={`${downloadBase}.png`}>
      <Download size={12} />
      PNG
    </a>
  </div>
);

const LogoVariant = ({
  label,
  color,
  src,
  frame,
  hrefBase,
  downloadBase,
  previewClass,
}: {
  label: string;
  color: string;
  src: string;
  frame: string;
  hrefBase: string;
  downloadBase: string;
  previewClass: string;
}) => (
  <div className="rounded-lg border border-[#221c16] bg-[#0c0c0c] p-3">
    <div className={`flex h-16 items-center justify-center rounded-md px-3 ${frame}`}>
      <img src={src} alt="" className={previewClass} />
    </div>
    <p className="mt-2 text-sm font-bold text-[#f5f2ed]">{label}</p>
    <p className="text-[11px] text-[#b8aea2]">{color}</p>
    <LogoFileLinks hrefBase={hrefBase} downloadBase={downloadBase} />
  </div>
);

const LogoDownloads = () => (
  <section id="loga" className="mt-16 border-t border-[#1a140f] pt-10">
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className={footerHeading}>Loga ke stažení</h2>
        <p className="max-w-xl text-xs leading-relaxed text-[#b8aea2]">Nápis DRAXOR. zlatá #d8a876</p>
      </div>
      <a
        href="/downloads/draxor-logo-balicek.zip"
        download="draxor-logo-balicek.zip"
        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#c59b6d] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
      >
        <Download size={14} />
        Stáhnout celý balíček (ZIP)
      </a>
    </div>

    <div className="max-w-sm">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#d8a876]">Nápis DRAXOR</h3>
      <LogoVariant
        label="Zlatá"
        color="zlatá #d8a876"
        src="/draxor-text-gold.svg"
        frame="bg-[#121212]"
        hrefBase="/draxor-text-gold"
        downloadBase="draxor-text-gold"
        previewClass="h-8 w-full object-contain"
      />
    </div>
  </section>
);

const footerHeading = "text-sm font-bold mb-6 font-headline uppercase tracking-widest text-[#d8a876]";

const Footer = ({ onHome }: { onHome: boolean }) => (
  <footer className="border-t border-white/8 bg-black py-14 text-[#f5f2ed] md:py-16">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-3.5">
            <DraxorLogo className="h-8 w-auto" />
            <span className="text-2xl font-black tracking-tighter text-[#fbf8f5]">DRAXOR</span>
          </div>
          <p className="text-[#b8aea2] text-sm leading-relaxed font-light">
            Tvoříme vaši vizi ve dřevě a kovu s precizností a vášní. Od nadčasových dřevostaveb po moderní hliníkové konstrukce a akustické prvky.
          </p>
          <div className="flex space-x-4 pt-2">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram Draxor ${siteConfig.instagramHandle}`}
              className="w-9 h-9 rounded-full bg-[#121212] border border-[#221c16] flex items-center justify-center text-[#b8aea2] hover:text-[#d8a876] hover:border-[#c59b6d]/40 transition-colors"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        <div>
          <h2 className={footerHeading}>Navigace</h2>
          <ul className="space-y-3 text-sm text-[#b8aea2] font-light">
            <li>
              <a href={sectionHref(onHome, "produkty")} className="hover:text-[#d8a876] transition-colors">
                Produkty
              </a>
            </li>
            <li>
              <a href="/zahrada" className="hover:text-[#d8a876] transition-colors">
                Exteriér
              </a>
            </li>
            <li>
              <a href="/galerie" className="hover:text-[#d8a876] transition-colors">
                Galerie
              </a>
            </li>
            <li>
              <a href="/materialy" className="hover:text-[#d8a876] transition-colors">
                Materiály
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#d8a876] transition-colors inline-flex items-center space-x-1"
              >
                <span>Instagram ({siteConfig.instagramHandle})</span>
                <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <a href="/spoluprace" className="hover:text-[#d8a876] transition-colors">
                Jak spolupráce probíhá
              </a>
            </li>
            {siteConfig.showBlog && articles.length > 0 && (
              <li>
                <a href="/blog" className="hover:text-[#d8a876] transition-colors">
                  Blog & Tipy
                </a>
              </li>
            )}
            <li>
              <a href={sectionHref(onHome, "poptavka")} className="hover:text-[#d8a876] transition-colors">
                Nezávazná poptávka
              </a>
            </li>
            <li>
              <a href={routes.privacy} className="hover:text-[#d8a876] transition-colors">
                Ochrana osobních údajů
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={footerHeading}>Služby</h2>
          <ul className="space-y-3 text-sm text-[#b8aea2] font-light">
            <li>
              <a href="/chaty" className="hover:text-[#d8a876] transition-colors">
                Dřevěné chaty
              </a>
            </li>
            <li>
              <a href="/drevostavby" className="hover:text-[#d8a876] transition-colors">
                Dřevostavby na míru
              </a>
            </li>
            <li>
              <a href="/a-frame-chata" className="hover:text-[#d8a876] transition-colors">
                A-frame chaty
              </a>
            </li>
            <li>
              <a href="/srub" className="hover:text-[#d8a876] transition-colors">
                Sruby
              </a>
            </li>
            <li>
              <a href="/zahrada" className="hover:text-[#d8a876] transition-colors">
                Exteriér
              </a>
            </li>
            <li>
              <a href="/terasy" className="hover:text-[#d8a876] transition-colors">
                Terasy
              </a>
            </li>
            <li>
              <a href="/bioklimaticke-pergoly" className="hover:text-[#d8a876] transition-colors">
                Pergoly
              </a>
            </li>
            <li>
              <a href="/zahradni-prace" className="hover:text-[#d8a876] transition-colors">
                Zahradní práce
              </a>
            </li>
            <li>
              <a href="/altany" className="hover:text-[#d8a876] transition-colors">
                Altány
              </a>
            </li>
            <li>
              <a href="/akusticke-panely" className="hover:text-[#d8a876] transition-colors">
                Akustické panely
              </a>
            </li>
            <li>
              <a href={sectionHref(onHome, "poptavka")} className="hover:text-[#d8a876] transition-colors">
                Architektonické 3D návrhy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={footerHeading}>Kontakt</h2>
          <ul className="space-y-3 text-sm text-[#b8aea2] font-light">
            <li className="flex items-center space-x-3">
              <MapPin size={16} className="text-[#d8a876]" />
              <span>
                {siteConfig.city}, {siteConfig.country}
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-[#d8a876]" />
              <a href={`tel:${siteConfig.phoneTel}`} className="hover:text-[#d8a876] transition-colors">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-[#d8a876]" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[#d8a876] transition-colors">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Instagram size={16} className="text-[#d8a876]" />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#d8a876] transition-colors"
              >
                {siteConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <LogoDownloads />

      <div className="mt-16 pt-8 border-t border-[#1a140f] space-y-6">
        <div className="space-y-2 text-sm text-[#b8aea2] font-light">
          <h2 className={footerHeading}>Identifikace podnikatele</h2>
          <p>
            Obchodní jméno: <ConfigValue value={siteConfig.businessName} />
          </p>
          <p>
            IČO: <ConfigValue value={siteConfig.ico} />
          </p>
          <p>
            Sídlo: <ConfigValue value={siteConfig.address} />
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-[#8f8274] gap-4">
          <span>© {new Date().getFullYear()} DRAXOR.cz. Všechna práva vyhrazena.</span>
          <a href={routes.privacy} className="text-[#d8a876] underline underline-offset-4 hover:text-[#f5f2ed]">
            Zásady ochrany osobních údajů
          </a>
        </div>
      </div>
    </div>
  </footer>
);

function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center px-6 pt-32 pb-24">
      <div className="container mx-auto max-w-2xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5] mb-4">
          Stránka nenalezena
        </h1>
        <p className="text-[#b8aea2] font-light mb-8">Tato adresa na webu DRAXOR neexistuje.</p>
        <a
          href={routes.home}
          className="inline-flex bg-[#c59b6d] text-[#120e0b] hover:bg-[#d8a876] px-8 py-4 rounded-md text-sm font-bold uppercase tracking-wider"
        >
          Zpět na úvod
        </a>
      </div>
    </section>
  );
}

function MobileCallButton() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const targets = [document.getElementById("poptavka"), document.querySelector("footer")].filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setHide(visible.size > 0);
      },
      { threshold: 0.12 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={`tel:${siteConfig.phoneTel}`}
      className={`${hide ? "hidden" : "inline-flex md:hidden"} fixed bottom-4 right-4 z-40 items-center gap-2 bg-[#c59b6d] text-[#120e0b] hover:bg-[#d8a876] px-5 py-3 rounded-md text-sm font-bold uppercase tracking-wider shadow-lg shadow-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5eee6]`}
    >
      <Phone size={16} />
      Zavolat
    </a>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  const [inquiryType, setInquiryType] = useState("");
  const path = normalizePath(initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/"));
  const page = resolvePage(path);
  const onHome = page.kind === "home";

  useEffect(() => {
    if (!onHome || typeof window === "undefined") return;
    const typ = new URLSearchParams(window.location.search).get("typ");
    if (typ && (buildingTypes as readonly string[]).includes(typ)) setInquiryType(typ);
    if (!window.location.hash) return;
    const hash = window.location.hash === "#galerie" ? "#instagram" : window.location.hash;
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView();
  }, [onHome]);

  return (
    <div
      className={`bg-black min-h-screen selection:bg-[#c59b6d] selection:text-[#120e0b] font-sans antialiased text-[#f5f2ed] ${
        isConversionPath(path) ? "pb-28 md:pb-0" : ""
      }`}
    >
      <Navbar onHome={onHome} />
      <main>
        {page.kind === "home" && (
          <>
            <Hero />
            <FeaturedProducts />
            <InstagramGrid />
            <QuoteSection preferredType={inquiryType} />
          </>
        )}
        {page.kind === "privacy" && <PrivacyPolicy />}
        {page.kind === "garden" && <GardenPage />}
        {page.kind === "galerie" && <GalerieRedirect />}
        {page.kind === "materials" && <MaterialsPage />}
        {page.kind === "process" && <ProcessPage />}
        {page.kind === "product" && <ProductPage product={page.product} />}
        {page.kind === "blog" && <BlogIndex />}
        {page.kind === "article" && <BlogArticle article={page.article} />}
        {page.kind === "notFound" && <NotFound />}
      </main>
      <Footer onHome={onHome} />
      {!isConversionPath(path) && <MobileCallButton />}
    </div>
  );
}
