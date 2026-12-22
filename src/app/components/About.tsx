import { Section } from "./Section";

export function About() {
  return (
    <Section id="om-meg" title="Om meg" tone="surface">
      <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-14">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed text-ink">
          <p>
            Jeg er medgründer i Pluzz AS. Vi lager Guidacle, en AI-lydguide som forteller om stedene du går
            forbi, og Studentguiden, som viser studenter hva de har krav på. Jeg har ansvaret for produkt og
            design, og for at helheten henger sammen fra app til backend. Jeg bruker KI-verktøy aktivt i utviklingen. Min jobb er å bestemme hva som skal bygges, ta
            arkitektur- og teknologivalgene og kvalitetssikre resultatet.
          </p>
          <p>
            Før masteren jobbet jeg et år som teknisk konsulent hos Eye-share i Stavanger, tett på kundene. Der
            lærte jeg å oversette mellom det kundene trenger og det teknologien kan levere.
          </p>
          <p>
            Høsten 2026 var jeg gruppelærer i IN5320 ved UiO, et masteremne om utvikling på store plattformer. Å forklare noe så godt at andre kommer videre på egen hånd, er noe av det jeg liker best.
          </p>
          <p>
            Bakgrunnen min er bred med vilje: ett år kunst og design, en bachelor i anvendt datateknologi med
            studieretning menneske maskin interaksjon, og en master i design, bruk og interaksjon.
          </p>
        </div>
        <div className="self-start rounded-xl border-l-4 border-brand bg-paper p-6">
          <h3 id="ser-etter-tittel" className="text-xl font-semibold text-ink">
            Hva jeg ser etter
          </h3>
          <p className="mt-3 leading-relaxed text-ink">
            Jeg er ferdig med masteren i juni 2027 og ser etter en jobb fra august 2027 innen UX-design,
            tjenestedesign, produkt eller teknologirådgivning.
          </p>
        </div>
      </div>
    </Section>
  );
}
