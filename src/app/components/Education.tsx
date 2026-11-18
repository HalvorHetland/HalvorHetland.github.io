import { Section } from "./Section";
import { EntryList } from "./Experience";

const education = [
  {
    title: "Master i informatikk: design, bruk og interaksjon",
    org: "Universitetet i Oslo",
    period: "August 2025 til juni 2027",
    text: "Emner i interaksjon med KI, plattformøkosystemer (A) og brukerstudier. Masteroppgave om hva det koster når KI leser nettsider.",
  },
  {
    title: "Bachelor i anvendt datateknologi",
    org: "OsloMet",
    period: "2020 til 2023",
    text: "Studieretning menneske maskin interaksjon. Karakter A på bacheloroppgaven og i webapplikasjoner og testing av programvare. Utveksling ved Amsterdam University of Applied Sciences.",
  },
  {
    title: "Kunst og design, første år av bachelor",
    org: "OsloMet",
    period: "2019 til 2020",
    text: "Ett år med farge, form og kreativt arbeid.",
  },
];

export function Education() {
  return (
    <Section id="utdanning" title="Utdanning">
      <EntryList items={education} />
    </Section>
  );
}
