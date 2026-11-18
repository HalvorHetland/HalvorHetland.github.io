import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";

const navItems = [
  { name: "Hjem", id: "hjem" },
  { name: "Om meg", id: "om-meg" },
  { name: "Prosjekter", id: "prosjekter" },
  { name: "Erfaring", id: "erfaring" },
  { name: "Utdanning", id: "utdanning" },
  { name: "Kontakt", id: "kontakt" },
];

/** onHome: på forsiden peker lenkene til seksjoner på samme side. */
export function Navigation({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => {
    if (id === "hjem") return onHome ? "#hjem" : "/";
    return onHome ? `#${id}` : `/#${id}`;
  };

  const linkClass =
    "rounded-md px-3 py-2 text-[0.95rem] font-medium text-ink hover:bg-line/60 hover:text-brand";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-line bg-paper/95 backdrop-blur" : "border-transparent bg-paper"
      }`}
    >
      <nav aria-label="Hovedmeny" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href={onHome ? "#hjem" : "/"} className="rounded-md text-lg font-semibold tracking-tight text-ink">
          Halvor Hetland
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={href(item.id)} className={linkClass}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-line/60"
            aria-expanded={open}
            aria-controls="mobilmeny"
            aria-label={open ? "Lukk menyen" : "Åpne menyen"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </nav>

      <div id="mobilmeny" hidden={!open} className="border-y border-line bg-paper shadow-lg md:hidden">
        <ul className="mx-auto max-w-5xl px-4 py-3">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={href(item.id)}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-lg font-medium text-ink hover:bg-line/60 hover:text-brand"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
