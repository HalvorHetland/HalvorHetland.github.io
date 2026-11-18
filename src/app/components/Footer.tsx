import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { contact } from "../content/contact";

const linkClass =
  "inline-flex min-h-11 items-center gap-3 rounded-md text-lg font-medium text-ink underline decoration-line underline-offset-4 hover:text-brand hover:decoration-brand";

export function Footer() {
  return (
    <footer id="kontakt" aria-labelledby="kontakt-tittel" className="border-t border-line bg-paper px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 id="kontakt-tittel" className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Kontakt
        </h2>
        <ul className="mt-8 grid gap-2 sm:grid-cols-2">
          <li>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              <Mail className="h-5 w-5 shrink-0 text-brand" aria-hidden />
              {contact.email}
            </a>
          </li>
          <li>
            <a href={contact.phoneHref} className={linkClass}>
              <Phone className="h-5 w-5 shrink-0 text-brand" aria-hidden />
              {contact.phone}
            </a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Linkedin className="h-5 w-5 shrink-0 text-brand" aria-hidden />
              LinkedIn
              <span className="sr-only">(åpnes i ny fane)</span>
            </a>
          </li>
          <li>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Github className="h-5 w-5 shrink-0 text-brand" aria-hidden />
              GitHub
              <span className="sr-only">(åpnes i ny fane)</span>
            </a>
          </li>
        </ul>
        <p className="mt-14 border-t border-line pt-6 text-ink-muted">
          &copy; {new Date().getFullYear()} Halvor Hetland, Oslo
        </p>
      </div>
    </footer>
  );
}
