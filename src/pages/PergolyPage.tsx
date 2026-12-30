import { InquiryForm } from "../components/InquiryForm";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { RichText } from "../components/RichText";
import { faqsFromSeo, linkSentence, pergolySeo } from "../content/seo10";
import { images } from "../image-manifest";

const gallery = [
  { image: images.vizPergoly, alt: pergolySeo.imageAlts[0] },
  { image: images.pergola, alt: pergolySeo.imageAlts[1] },
  { image: images.vizTerasovaPrkna, alt: pergolySeo.imageAlts[2] },
];

export function PergolyPage() {
  const faqs = faqsFromSeo(pergolySeo.faqs);

  return (
    <>
      <article className="pt-32 pb-16">
        <div className="container mx-auto max-w-3xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Pergoly</p>
          <h1 className="mb-6 font-headline text-4xl font-bold tracking-tight text-[#fbf8f5] md:text-5xl">
            {pergolySeo.h1}
          </h1>

          {pergolySeo.sections.map((section) => (
            <section key={section.h2}>
              <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
                {section.h2}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-5 text-base font-light leading-relaxed text-[#d6cec3]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {gallery.map((item) => (
              <div key={item.alt} className="overflow-hidden rounded-lg border border-[#221c16] bg-[#0c0c0c]">
                <ResponsiveImage
                  image={item.image}
                  alt={item.alt}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-bold font-headline uppercase tracking-tight text-[#fbf8f5]">
            Časté otázky
          </h2>
          <div className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <section key={faq.q}>
                <h3 className="mb-2 text-lg font-bold text-[#fbf8f5]">{faq.q}</h3>
                <p className="text-sm font-light leading-relaxed text-[#d6cec3]">{faq.a}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 space-y-4 text-base font-light leading-relaxed text-[#d6cec3]">
            {pergolySeo.links.map((link) => (
              <p key={link.sentence}>
                <RichText text={linkSentence(link)} />
              </p>
            ))}
          </div>

          <p className="mt-10">
            <a
              href="/#poptavka"
              className="inline-flex items-center justify-center bg-[#c59b6d] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#120e0b] hover:bg-[#d8a876]"
            >
              Nezávazná poptávka
            </a>
          </p>
        </div>
      </article>
      <InquiryForm
        preferredType="Pergoly"
        heading="Poptat pergolu"
        lead="Napište rozměr, umístění a přiložte popis místa. Cena na zakázku."
      />
    </>
  );
}
