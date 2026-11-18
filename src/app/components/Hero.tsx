import { Linkedin, Mail } from "lucide-react";
import portrait from "../../assets/halvor-portrett.webp";
import { contact } from "../content/contact";

export function Hero() {
  return (
    <section id="hjem" aria-labelledby="hjem-tittel" className="bg-paper px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <h1 id="hjem-tittel" className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl md:text-6xl">
            Halvor Hetland
          </h1>
          <p className="mt-3 text-xl font-medium text-brand sm:text-2xl">UX, produkt og teknologi</p>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink">
            Jeg tar master i informatikk: design, bruk og interaksjon ved Universitetet i Oslo, og er ferdig i
            juni 2027. Jeg liker best arbeidet der brukere, forretning og teknologi møtes: å finne ut hva folk
            trenger, teste det tidlig og få det bygget.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#prosjekter"
              className="inline-flex min-h-11 items-center rounded-lg bg-brand px-5 font-semibold text-brand-ink hover:opacity-90"
            >
              Se prosjektene
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-ink px-5 font-semibold text-ink hover:bg-line/60"
            >
              <Mail className="h-4 w-4" aria-hidden />
              Kontakt meg
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-ink px-5 font-semibold text-ink hover:bg-line/60"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
              LinkedIn
              <span className="sr-only">(åpnes i ny fane)</span>
            </a>
          </div>
        </div>
        <img
          src={portrait}
          alt="Portrett av Halvor Hetland i lys skjorte, smilende mot kamera."
          width={640}
          height={640}
          className="order-first h-36 w-36 rounded-full border border-line object-cover sm:h-44 sm:w-44 md:order-none md:h-64 md:w-64"
        />
      </div>
    </section>
  );
}
