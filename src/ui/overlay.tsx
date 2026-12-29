import { identity } from "../content/content";
import { VIEW_LABELS, ZONE_VIEWS, type View, type Zone } from "./views";

/* The DOM layer over the world: brand (top-left), zone-aware nav
   (top-right — the accessible twin of the 3D markers), and the hint. */

export function Overlay({
  zone,
  activeView,
  onSelect,
  onEnterSite,
  onBackToIntro,
}: {
  zone: Zone;
  activeView: View | null;
  onSelect: (view: View) => void;
  onEnterSite: () => void;
  onBackToIntro: () => void;
}) {
  const chip = (active: boolean) =>
    `rounded-control px-3.5 py-1.5 font-display text-sm font-semibold transition-colors ${
      active ? "bg-navy text-white" : "bg-white/70 text-navy backdrop-blur hover:bg-white"
    }`;

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-5">
        <div className="pointer-events-auto">
          <p className="font-display text-xl font-bold text-navy-dark">{identity.name}</p>
          <p className="text-sm text-ink-muted">{identity.role}</p>
        </div>
        <nav className="pointer-events-auto flex flex-wrap justify-end gap-2" aria-label="Sections">
          {zone === "site" && (
            <button type="button" onClick={onBackToIntro} className={chip(false)}>
              ← Mon espace
            </button>
          )}
          {ZONE_VIEWS[zone].map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => onSelect(view)}
              aria-pressed={activeView === view}
              className={chip(activeView === view)}
            >
              {VIEW_LABELS[view]}
            </button>
          ))}
          {zone === "intro" && (
            <button
              type="button"
              onClick={onEnterSite}
              className="rounded-control bg-gold px-3.5 py-1.5 font-display text-sm font-semibold text-navy-dark transition-transform hover:-translate-y-0.5"
            >
              Visiter le chantier Build2B →
            </button>
          )}
        </nav>
      </div>

      {!activeView && (
        <p className="pointer-events-none fixed inset-x-0 bottom-5 z-10 px-5 text-center text-sm text-ink-muted">
          {zone === "intro"
            ? "Faites glisser pour explorer — les repères or sont cliquables"
            : "Bienvenue sur le chantier Build2B — cliquez les repères or"}
        </p>
      )}
    </>
  );
}
