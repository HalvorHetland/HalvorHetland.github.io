import { ArrowRight, Github } from "lucide-react";
import { Section } from "./Section";
import { TodoBox } from "./Todo";
import { caseUrl, cases, otherProjects, otherProjectsTodo, type CaseStudy } from "../content/cases";

function Role({ role }: { role: CaseStudy["cardRole"] }) {
  if (typeof role === "string") {
    return (
      <p className="mt-3 text-ink-muted">
        <span className="font-semibold text-ink">Rolle: </span>
        {role}
      </p>
    );
  }
  return (
    <div className="mt-3">
      <TodoBox item={role} compact />
    </div>
  );
}

function CaseCard({ item }: { item: CaseStudy }) {
  const featured = item.featured && item.hero.kind === "figure";
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow focus-within:ring-[3px] focus-within:ring-brand focus-within:ring-offset-2 focus-within:ring-offset-paper hover:shadow-lg ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1fr_1fr]" : ""
      }`}
    >
      {featured && item.hero.kind === "figure" && (
        <div className="flex items-end justify-center gap-4 bg-paper px-6 pt-8 md:order-last">
          {item.hero.images.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt=""
              width={img.width}
              height={img.height}
              className="h-auto w-[42%] max-w-[200px] translate-y-6 rounded-t-[1.5rem] border border-line shadow-sm"
            />
          ))}
        </div>
      )}
      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:p-10" : ""}`}>
        {featured && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand">Hovedcase</p>
        )}
        <h3 className={`font-semibold tracking-tight text-ink ${featured ? "text-3xl" : "text-xl"}`}>
          <a
            href={caseUrl(item.slug)}
            className="rounded-sm outline-none after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-brand"
          >
            {item.title}
          </a>
        </h3>
        <p className={`mt-3 leading-relaxed text-ink ${featured ? "text-lg" : ""}`}>{item.cardText}</p>
        <Role role={item.cardRole} />
        <p aria-hidden className="mt-auto flex items-center gap-1 pt-5 font-semibold text-brand">
          Les hele caset
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="prosjekter" title="Prosjekter">
      <div className="grid gap-6 md:grid-cols-2">
        {cases.map((c) => (
          <CaseCard key={c.slug} item={c} />
        ))}
      </div>

      <h3 className="mb-4 mt-16 text-2xl font-semibold tracking-tight text-ink">Andre prosjekter</h3>
      <ul className="divide-y divide-line border-y border-line">
        {otherProjects.map((p) => (
          <li key={p.title} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-ink">{p.title}</p>
              <p className="text-ink-muted">{p.text}</p>
            </div>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md font-medium text-brand underline underline-offset-4"
            >
              <Github className="h-4 w-4" aria-hidden />
              Koden for {p.title}
              <span className="sr-only">(åpnes i ny fane)</span>
            </a>
          </li>
        ))}
      </ul>
      <TodoBox item={otherProjectsTodo} />
    </Section>
  );
}
