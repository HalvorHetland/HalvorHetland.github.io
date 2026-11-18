import type { Todo } from "../content/cases";

// Synlig merke for innhold bare Halvor kan fylle inn. Produksjonsbygget stopper
// så lenge noen av disse finnes (scripts/sjekk-todo.mjs).
export function TodoBox({ item, compact = false }: { item: Todo; compact?: boolean }) {
  return (
    <aside
      role="note"
      aria-label={`Gjenstår: ${item.type}`}
      className={`rounded-lg border-2 border-dashed border-todo-line bg-todo-bg text-todo-ink ${
        compact ? "px-3 py-2 text-sm" : "my-6 px-4 py-3"
      }`}
    >
      <p>
        <span className="mr-2 inline-block rounded bg-todo-ink px-1.5 py-0.5 text-xs font-bold tracking-wide text-todo-bg">
          {item.type}
        </span>
        {item.text}
      </p>
      {item.found && (
        <p className="mt-2 text-sm">
          <span className="font-semibold">Funnet: </span>
          {item.found}
        </p>
      )}
    </aside>
  );
}
