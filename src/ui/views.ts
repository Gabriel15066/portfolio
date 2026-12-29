/* The experience has two zones — the dev corner (intro) and the Build2B
   construction site — and three content panels. */

export type Zone = "intro" | "site";
export type View = "about" | "project" | "contact";

export const VIEW_LABELS: Record<View, string> = {
  about: "À propos",
  project: "Le projet Build2B",
  contact: "Contact",
};

/** Which panels belong to which zone (drives the top-right nav). */
export const ZONE_VIEWS: Record<Zone, View[]> = {
  intro: ["about"],
  site: ["project", "contact"],
};
