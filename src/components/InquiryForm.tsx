import { ArrowRight, CheckCircle2, CircleAlert, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { formspreeEndpoint, pageHref, routes, siteConfig } from "../site.config";

const fieldClass =
  "w-full bg-[#121212] border border-[#221c16] p-4 text-sm text-[#f5f2ed] placeholder-[#8f8274] focus:outline-none focus:border-[#c59b6d] focus:bg-[#181818] transition-colors";

export function InquiryForm({
  preferredType,
  heading,
  lead,
}: {
  preferredType: string;
  heading: string;
  lead: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "mailto">("idle");

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!formData.name || !formData.email) return;

    const endpoint = formspreeEndpoint();
    const subject = `Poptávka DRAXOR – ${formData.name}`;
    const body = [
      `Jméno: ${formData.name}`,
      `E-mail: ${formData.email}`,
      `Telefon: ${formData.phone || "Neuvedeno"}`,
      `Typ stavby: ${preferredType}`,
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
          typ_stavby: preferredType,
          lokalita_stavby: "",
          obec: "",
          orientacni_rozpocet: "",
          _subject: subject,
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="scroll-mt-28 border-t border-[#1f1914] bg-black py-12 pb-28 text-[#f5f2ed] md:py-16" id="poptavka">
      <div className="container mx-auto max-w-3xl px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#d8a876]">Poptávka</p>
        <h2 className="mb-4 font-headline text-3xl font-bold uppercase tracking-tight text-[#fbf8f5]">{heading}</h2>
        <p className="mb-5 text-base font-light leading-relaxed text-[#d6cec3]">{lead}</p>
        <p className="mb-5 text-sm text-[#d8a876]">
          Předvybraný produkt: <span className="font-semibold text-[#f5eee6]">{preferredType}</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-3 border border-[#221c16] bg-[#0c0c0c] p-5 md:space-y-4 md:p-8">
          {status === "success" ? (
            <div role="status" className="space-y-3 border border-[#c59b6d]/40 bg-[#121212] p-8 text-center">
              <CheckCircle2 size={48} className="mx-auto text-[#d8a876]" />
              <h3 className="font-headline text-xl font-bold text-[#fbf8f5]">Poptávka byla úspěšně odeslána</h3>
              <p className="text-sm leading-relaxed text-[#b8aea2]">Děkujeme. Ozveme se vám s dalšími kroky.</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#d8a876] underline underline-offset-4 hover:text-[#f5f2ed]"
              >
                Odeslat další poptávku
              </button>
            </div>
          ) : (
            <>
              {status === "error" && (
                <div role="alert" className="space-y-2 border border-[#c59b6d]/40 bg-[#121212] p-4 text-sm text-[#ecd7be]">
                  <p className="flex items-start gap-2 font-semibold text-[#fbf8f5]">
                    <CircleAlert size={18} className="mt-0.5 shrink-0 text-[#d8a876]" />
                    Poptávku se nepodařilo odeslat.
                  </p>
                  <p className="leading-relaxed text-[#b8aea2]">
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
                <div role="status" className="space-y-2 border border-[#c59b6d]/40 bg-[#121212] p-4 text-sm">
                  <p className="flex items-start gap-2 font-semibold text-[#fbf8f5]">
                    <Mail size={18} className="mt-0.5 shrink-0 text-[#d8a876]" />
                    Zpráva se z webu neodeslala.
                  </p>
                  <p className="leading-relaxed text-[#b8aea2]">
                    Otevřeli jsme e-mail ve vašem programu s předvyplněnou poptávkou. Je potřeba ji ještě ručně odeslat.
                  </p>
                </div>
              )}
              <input type="hidden" name="typ_stavby" value={preferredType} />
              <div>
                <label htmlFor="landing-name" className="sr-only">
                  Jméno a příjmení
                </label>
                <input
                  id="landing-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Vaše jméno a příjmení *"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="landing-email" className="sr-only">
                  E-mail
                </label>
                <input
                  id="landing-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Váš e-mail *"
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="landing-phone" className="sr-only">
                  Telefon
                </label>
                <input
                  id="landing-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Telefon (volitelné)"
                  value={formData.phone}
                  onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="landing-message" className="sr-only">
                  Zpráva
                </label>
                <textarea
                  id="landing-message"
                  name="message"
                  placeholder="Popište stručně místo, rozměr a představu..."
                  rows={3}
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  className={`${fieldClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                aria-busy={status === "submitting"}
                className="flex w-full cursor-pointer items-center justify-center gap-3 bg-[#c59b6d] py-4 text-sm font-bold uppercase tracking-widest text-[#120e0b] hover:bg-[#d8a876] disabled:opacity-50"
              >
                <span>{status === "submitting" ? "Odesílám…" : "Odeslat poptávku"}</span>
                <ArrowRight size={18} />
              </button>
              <p className="text-[11px] leading-relaxed text-[#8f8274]">
                Odesláním berete na vědomí zpracování jména, e-mailu, telefonu, typu stavby a textu zprávy za účelem
                vyřízení poptávky. Více v{" "}
                <a href={pageHref(routes.privacy)} className="text-[#d8a876] underline underline-offset-4">
                  Zásadách ochrany osobních údajů
                </a>
                .
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
