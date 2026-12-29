import { Suspense, lazy } from "react";
import { identity } from "../content/content";

// The 3D chunk only downloads after the text is on screen.
const HeroScene = lazy(() => import("../scene/hero-scene"));

function Hero() {
  return (
    <header className="bg-navy text-white">
      <div className="mx-auto grid min-h-[70vh] max-w-5xl grid-cols-1 items-center gap-8 px-5 py-16 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="font-display text-sm font-semibold uppercase tracking-widest text-gold">
            {identity.role}
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight lg:text-5xl">
            {identity.name}
          </h1>
          <p className="max-w-md text-lg text-white/80">{identity.tagline}</p>
          <div className="flex gap-3 pt-2">
            <a
              href="#projet"
              className="rounded-control bg-gold px-5 py-2.5 font-display font-semibold text-navy-dark transition-transform hover:-translate-y-0.5"
            >
              Voir mon travail
            </a>
            <a
              href="#contact"
              className="rounded-control border border-white/30 px-5 py-2.5 font-display font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Me contacter
            </a>
          </div>
        </div>

        <div className="h-72 lg:h-96">
          <Suspense fallback={<div className="h-full" aria-hidden />}>
            <HeroScene />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

export { Hero };
