/* One shared flag: visitors who asked their system for less motion get a
   still scene (no slewing crane, no pulsing markers, instant camera). */
export const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
