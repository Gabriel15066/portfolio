import { useEffect } from "react";
import { identity, links, project } from "../content/content";
import { VIEW_LABELS, type View } from "./views";

/* The slide-over panel: the DOM side of the experience. The 3D markers (or
   the top-right nav) open it; Escape or the close button dismiss it. */

function AboutContent() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg font-medium text-navy-dark">{identity.tagline}</p>
      <p className="text-ink-muted">
        {identity.role} — je travaille sur Build2B, une plateforme SaaS du BTP, où je développe
        des features de bout en bout, je relis le code de l'équipe et je tiens la documentation
        technique. J'aime les interfaces propres, les specs lues avant de coder, et les tests
        qui attrapent de vrais bugs.
      </p>
      <p className="text-ink-muted">
        Basé en {identity.location}. Ce site est lui-même un terrain de jeu : React, Tailwind,
        et la scène 3D que vous venez de survoler (React Three Fiber).
      </p>
    </div>
  );
}

function ProjectContent() {
  return (
    <div className="flex flex-col gap-6">
      <p className="text-ink-muted">{project.pitch}</p>
      <p className="text-ink">{project.role}</p>

      <dl className="grid grid-cols-2 gap-3">
        {project.numbers.map((n) => (
          <div key={n.label} className="rounded-card border border-line bg-white p-4">
            <dd className="font-display text-xl font-bold text-navy">{n.value}</dd>
            <dt className="mt-0.5 text-xs text-ink-muted">{n.label}</dt>
          </div>
        ))}
      </dl>

      <ul className="flex flex-wrap gap-2" aria-label="Stack technique">
        {project.stack.map((item) => (
          <li key={item} className="rounded-control bg-navy/5 px-2.5 py-1 text-xs font-medium text-navy">
            {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-4">
        {project.highlights.map((h) => (
          <article key={h.title} className="rounded-card border border-line bg-white p-4">
            <h3 className="font-display text-base font-semibold text-navy-dark">{h.title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{h.problem}</p>
            <p className="mt-1.5 text-sm text-ink">{h.action}</p>
            <p className="mt-1.5 text-sm font-medium text-navy">{h.result}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function ContactContent() {
  return (
    <div className="flex flex-col items-start gap-4">
      <p className="text-ink-muted">Le moyen le plus simple de me joindre :</p>
      <a
        href={`mailto:${links.email}`}
        className="rounded-control bg-gold px-5 py-2.5 font-display font-semibold text-navy-dark"
      >
        {links.email}
      </a>
      <nav className="flex gap-4 pt-1 text-sm" aria-label="Réseaux">
        <a href={links.github} className="font-medium text-navy underline-offset-4 hover:underline">
          GitHub
        </a>
        <a href={links.linkedin} className="font-medium text-navy underline-offset-4 hover:underline">
          LinkedIn
        </a>
      </nav>
    </div>
  );
}

const CONTENT: Record<View, () => React.ReactNode> = {
  about: AboutContent,
  project: ProjectContent,
  contact: ContactContent,
};

export function Panel({ view, onClose }: { view: View; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const Content = CONTENT[view];

  return (
    <aside
      role="dialog"
      aria-label={VIEW_LABELS[view]}
      className="fixed inset-y-0 right-0 z-20 flex w-full max-w-md flex-col bg-paper shadow-2xl"
    >
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-2xl font-bold text-navy-dark">{VIEW_LABELS[view]}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le panneau"
          className="flex size-9 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-navy/10 hover:text-navy"
        >
          ✕
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <Content />
      </div>
    </aside>
  );
}
