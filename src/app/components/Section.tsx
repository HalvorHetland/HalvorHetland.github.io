import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
  tone = "paper",
}: {
  id: string;
  title: string;
  children: ReactNode;
  tone?: "paper" | "surface";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-tittel`}
      className={`border-t border-line px-4 py-16 sm:px-6 md:py-24 ${
        tone === "surface" ? "bg-surface" : "bg-paper"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id={`${id}-tittel`}
          className="mb-10 text-3xl font-semibold tracking-tight text-ink md:text-4xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
