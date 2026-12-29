import { project } from "../content/content";

function Project() {
  return (
    <section id="projet" className="mx-auto max-w-5xl px-5 py-20">
      <p className="font-display text-sm font-semibold uppercase tracking-widest text-navy-mid">
        Projet principal
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold text-navy-dark">{project.name}</h2>
      <p className="mt-4 max-w-2xl text-lg text-ink-muted">{project.pitch}</p>
      <p className="mt-3 max-w-2xl text-ink">{project.role}</p>

      {/* Numbers */}
      <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {project.numbers.map((n) => (
          <div key={n.label} className="rounded-card border border-line bg-white p-5">
            <dt className="text-sm text-ink-muted">{n.label}</dt>
            <dd className="mt-1 font-display text-2xl font-bold text-navy">{n.value}</dd>
          </div>
        ))}
      </dl>

      {/* Stack */}
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack technique">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-control bg-navy/5 px-3 py-1 text-sm font-medium text-navy"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Highlights */}
      <div className="mt-12 flex flex-col gap-6">
        {project.highlights.map((h) => (
          <article key={h.title} className="rounded-card border border-line bg-white p-6">
            <h3 className="font-display text-xl font-semibold text-navy-dark">{h.title}</h3>
            <div className="mt-3 grid gap-3 text-sm leading-relaxed lg:grid-cols-3">
              <p>
                <span className="font-semibold text-navy-mid">Le problème. </span>
                <span className="text-ink-muted">{h.problem}</span>
              </p>
              <p>
                <span className="font-semibold text-navy-mid">Ce que j'ai fait. </span>
                <span className="text-ink-muted">{h.action}</span>
              </p>
              <p>
                <span className="font-semibold text-navy">Le résultat. </span>
                <span className="text-ink-muted">{h.result}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export { Project };
