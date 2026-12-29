import { identity, links } from "../content/content";

function Contact() {
  return (
    <footer id="contact" className="bg-navy-dark text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-16">
        <h2 className="font-display text-3xl font-bold">Travaillons ensemble</h2>
        <p className="max-w-md text-white/75">
          Basé en {identity.location}. Le moyen le plus simple de me joindre :
        </p>
        <a
          href={`mailto:${links.email}`}
          className="rounded-control bg-gold px-5 py-2.5 font-display font-semibold text-navy-dark"
        >
          {links.email}
        </a>
        <nav className="flex gap-5 pt-2 text-sm" aria-label="Réseaux">
          <a href={links.github} className="text-white/75 transition-colors hover:text-gold">
            GitHub
          </a>
          <a href={links.linkedin} className="text-white/75 transition-colors hover:text-gold">
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

export { Contact };
