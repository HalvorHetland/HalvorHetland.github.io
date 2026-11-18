import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Footer } from "./components/Footer";
import { CasePage } from "./pages/CasePage";
import { cases } from "./content/cases";

// Hvert case har sin egen HTML-fil under /prosjekter/<slug>/ (se vite.config.ts),
// så adressen kan lenkes direkte fra en søknad. Her velger vi side ut fra stien.
function currentCase() {
  const match = window.location.pathname.match(/^\/prosjekter\/([^/]+)\/?$/);
  return match ? cases.find((c) => c.slug === match[1]) : undefined;
}

export default function App() {
  const item = currentCase();
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#hovedinnhold"
        className="sr-only z-[60] rounded-md bg-brand px-4 py-3 font-semibold text-brand-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Hopp til hovedinnholdet
      </a>
      <Navigation onHome={!item} />
      <main id="hovedinnhold" tabIndex={-1} className="outline-none">
        {item ? (
          <CasePage item={item} />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Education />
            <Skills />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
