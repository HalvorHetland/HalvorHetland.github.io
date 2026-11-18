import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Figure } from "../components/Figure";
import { TodoBox } from "../components/Todo";
import { caseUrl, cases, type Block, type CaseStudy } from "../content/cases";

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="my-5 text-lg leading-relaxed text-ink">
          {block.lead && <strong className="font-semibold">{block.lead} </strong>}
          {block.text}
        </p>
      );
    case "list":
      return (
        <div className="my-5">
          {block.intro && <p className="text-lg leading-relaxed text-ink">{block.intro}</p>}
          <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-relaxed text-ink marker:text-brand">
            {block.items.map((i) => (
              <li key={i.label}>
                <strong className="font-semibold">{i.label}</strong> {i.text}
              </li>
            ))}
          </ul>
        </div>
      );
    case "figure":
      return <Figure images={block.images} caption={block.caption} />;
    case "todo":
      return <TodoBox item={block} />;
  }
}

export function CasePage({ item }: { item: CaseStudy }) {
  const index = cases.findIndex((c) => c.slug === item.slug);
  const next = cases[(index + 1) % cases.length];

  useEffect(() => {
    document.title = `${item.title} | Halvor Hetland`;
  }, [item.title]);

  return (
    <article className="bg-paper px-4 pb-20 pt-24 sm:px-6 md:pt-32">
      <div className="mx-auto max-w-3xl">
        <a
          href="/#prosjekter"
          className="inline-flex min-h-11 items-center gap-2 rounded-md font-medium text-brand underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Alle prosjekter
        </a>

        <header className="mt-6">
          <h1 className="text-4xl font-semibold tracking-tight text-ink md:text-5xl">{item.title}</h1>
          <p className="mt-4 text-xl leading-relaxed text-ink">{item.cardText}</p>
          {(item.links.length > 0 || item.linksTodo) && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {item.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border-2 border-ink px-4 font-semibold text-ink hover:bg-line/60"
                  >
                    {l.label}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    <span className="sr-only">(åpnes i ny fane)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {item.linksNote && <p className="mt-3 text-ink-muted">{item.linksNote}</p>}
          {item.linksTodo && <TodoBox item={item.linksTodo} />}
        </header>

        {item.hero.kind === "figure" ? (
          <Figure images={item.hero.images} caption={item.hero.caption} eager />
        ) : (
          <TodoBox item={item.hero} />
        )}

        {item.sections.map((s) => (
          <section key={s.heading} aria-labelledby={`${item.slug}-${s.heading}`} className="mt-12">
            <h2
              id={`${item.slug}-${s.heading}`}
              className="border-b border-line pb-2 text-2xl font-semibold tracking-tight text-ink md:text-3xl"
            >
              {s.heading}
            </h2>
            {s.blocks.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
          </section>
        ))}

        <nav aria-label="Flere case" className="mt-16 border-t border-line pt-8">
          <a
            href={caseUrl(next.slug)}
            className="group block rounded-2xl border border-line bg-surface p-6 hover:shadow-lg"
          >
            <span className="block text-ink-muted">Neste case</span>
            <span className="mt-1 flex items-center gap-2 text-2xl font-semibold text-ink group-hover:text-brand">
              {next.title}
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </a>
        </nav>
      </div>
    </article>
  );
}
