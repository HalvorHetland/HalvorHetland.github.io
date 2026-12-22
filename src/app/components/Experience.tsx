import { Section } from "./Section";

const experiences = [
  {
    title: "Medgründer, produkt og design",
    org: "Pluzz AS, Oslo",
    period: "Mai 2026 til nå",
    text: "Var med på å starte Pluzz AS, som lager apper. Den første er AI-lydguiden Guidacle, som er lansert på App Store og Google Play. Den andre er Studentguiden, som er i testing. Ansvar for produkt og design, og for helheten i løsningene.",
  },
  {
    title: "Gruppelærer",
    org: "Institutt for informatikk, Universitetet i Oslo",
    period: "August til november 2026, 25 prosent stilling",
    text: "Gruppelærer i IN5320 Development in Platform Ecosystems, et masteremne jeg selv fullførte med A. Jeg holdt gruppetimer og veiledet studentgrupper som bygget apper på DHIS2.",
  },
  {
    title: "Teknisk konsulent",
    org: "Eye-share AS, Stavanger",
    period: "September 2023 til juli 2024, fulltid",
    text: "Jobbet i avdelingen Capture Services med leveranser, oppgraderinger, teknisk forvaltning og brukerstøtte for programvare for fakturahåndtering, i tett dialog med kundene.",
  },
  {
    title: "Turntrener",
    org: "Nordstrand turnforening og Sandnes turnforening",
    period: "2016 til 2022",
    text: "Trener for unge gymnaster. Planla og ledet treninger.",
  },
];

export type Entry = { title: string; org: string; period: string; text: string };

export function EntryList({ items }: { items: Entry[] }) {
  return (
    <ol className="space-y-10 border-l-2 border-line pl-6 sm:pl-8">
      {items.map((e) => (
        <li key={e.title + e.org} className="relative max-w-prose">
          <span aria-hidden className="absolute -left-[33px] top-2 h-3 w-3 rounded-full bg-brand sm:-left-[41px]" />
          <h3 className="text-xl font-semibold text-ink">{e.title}</h3>
          <p className="mt-1 font-medium text-ink">{e.org}</p>
          <p className="mt-1 text-ink-muted">{e.period}</p>
          <p className="mt-3 leading-relaxed text-ink">{e.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="erfaring" title="Erfaring" tone="surface">
      <EntryList items={experiences} />
    </Section>
  );
}
