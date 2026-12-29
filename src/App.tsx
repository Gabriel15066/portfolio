import { Suspense, lazy, useState } from "react";
import { identity } from "./content/content";
import { Overlay } from "./ui/overlay";
import { Panel } from "./ui/panel";
import type { View, Zone } from "./ui/views";

// The 3D world (three.js) is its own chunk: the overlay paints first.
const World = lazy(() => import("./scene/world"));

function Loading() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 bg-navy text-white">
      <p className="font-display text-2xl font-bold">{identity.name}</p>
      <p className="animate-pulse text-sm text-white/70">Ouverture du chantier…</p>
    </div>
  );
}

function App() {
  const [zone, setZone] = useState<Zone>("intro");
  const [activeView, setActiveView] = useState<View | null>(null);

  function enterSite() {
    setActiveView(null);
    setZone("site");
  }

  function backToIntro() {
    setActiveView(null);
    setZone("intro");
  }

  return (
    <div className="h-dvh w-full overflow-hidden">
      <Suspense fallback={<Loading />}>
        <World
          zone={zone}
          activeView={activeView}
          onSelect={setActiveView}
          onEnterSite={enterSite}
        />
      </Suspense>
      <Overlay
        zone={zone}
        activeView={activeView}
        onSelect={setActiveView}
        onEnterSite={enterSite}
        onBackToIntro={backToIntro}
      />
      {activeView && <Panel view={activeView} onClose={() => setActiveView(null)} />}
    </div>
  );
}

export default App;
