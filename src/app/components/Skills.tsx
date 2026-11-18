import { Section } from "./Section";
import { TodoBox } from "./Todo";
import { todo } from "../content/cases";

const groups = [
  {
    title: "Innsikt og design",
    items: ["brukerintervjuer", "brukertesting", "brukerreiser", "prototyping i Figma", "universell utforming (WCAG)"],
  },
  {
    title: "Produkt og rådgivning",
    items: ["behovsavklaring med kunder", "prioritering", "smidige metoder", "formidling og veiledning"],
  },
  {
    title: "Teknologi",
    items: [
      "React og React Native",
      "TypeScript og JavaScript",
      "Node.js",
      "Supabase og SQL",
      "C# og .NET",
      "KI-verktøy i utvikling",
    ],
  },
];

const skillsTodo = todo("BEKREFT", "Halvor, stryk det du ikke kan stå for i et intervju.");

export function Skills() {
  return (
    <Section id="ferdigheter" title="Ferdigheter" tone="surface">
      <TodoBox item={skillsTodo} />
      <div className="grid gap-8 md:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-xl font-semibold text-ink">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line bg-paper px-3 py-1.5 text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <dl className="mt-12 grid max-w-prose gap-4 text-lg">
        <div>
          <dt className="inline font-semibold text-ink">Språk: </dt>
          <dd className="inline text-ink">norsk (morsmål), engelsk (flytende), spansk (middels).</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-ink">Fritid: </dt>
          <dd className="inline text-ink">
            klatring, fotball på studentlaget FIFI og turn, der jeg tidligere var på juniorlandslaget.
          </dd>
        </div>
      </dl>
    </Section>
  );
}
