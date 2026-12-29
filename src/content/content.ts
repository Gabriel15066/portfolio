/* All the site's words live here, never in the components.
   Editing the portfolio = editing this file. */

export const identity = {
  name: "Gabriel",
  role: "Développeur Frontend React",
  tagline:
    "Je construis des applications web de production — propres, testées, pensées pour durer.",
  location: "France",
};

export const links = {
  github: "https://github.com/VOTRE-COMPTE", // TODO: ton compte perso
  linkedin: "https://www.linkedin.com/in/VOTRE-PROFIL", // TODO
  email: "votre@email.fr", // TODO: e-mail perso, pas le pro
};

export type Highlight = {
  title: string;
  problem: string;
  action: string;
  result: string;
};

export const project = {
  name: "Build2B",
  pitch:
    "Une plateforme SaaS qui met en relation les entreprises du BTP et les freelances, " +
    "et gère tout le cycle : sourcing, contrats, facturation, paiements.",
  role:
    "Développeur frontend sur une SPA React 19 utilisée chaque jour par trois publics " +
    "(freelances, clients, équipes internes) : features de bout en bout, revue de code, " +
    "design system, documentation technique de l'équipe.",
  stack: [
    "React 19",
    "TypeScript",
    "TanStack Query",
    "React Hook Form",
    "Zod",
    "Tailwind CSS",
    "Vitest",
    "Playwright",
  ],
  numbers: [
    { value: "7 mois", label: "de développement produit" },
    { value: "2 000+", label: "tests automatisés" },
    { value: "3", label: "publics servis par une app" },
    { value: "22 pages", label: "de documentation d'équipe" },
  ],
  highlights: [
    {
      title: "Les devis au forfait — un circuit à deux mains",
      problem:
        "Les devis se faisaient hors plateforme : PDF par e-mail, recopie manuelle côté staff.",
      action:
        "Un circuit complet : le freelance rédige à son prix, l'admin complète avec le prix " +
        "client et envoie vers l'outil comptable en un clic — concurrence et verrous gérés.",
      result:
        "Zéro recopie, confidentialité des prix garantie par construction, circuit testé de bout en bout.",
    },
    {
      title: "Le formulaire qui ne perd jamais la saisie",
      problem:
        "Un rafraîchissement de données en arrière-plan effaçait ce que l'admin tapait.",
      action:
        "Re-basage intelligent : les champs modifiés gardent la saisie, les autres prennent " +
        "les valeurs fraîches (reset + keepDirtyValues).",
      result: "Plus aucune perte de saisie — un pattern réutilisé depuis dans tout le projet.",
    },
    {
      title: "La documentation d'équipe",
      problem: "Sept mois de projet, zéro documentation : tout le savoir était oral.",
      action:
        "Un site Astro Starlight aux couleurs du produit : 22 pages en français simple — " +
        "architecture, circuits métier, guides pas-à-pas.",
      result: "Un nouveau développeur est opérationnel en une matinée.",
    },
  ] satisfies Highlight[],
  videoUrl: null as string | null, // la vidéo de présentation, quand elle sera montée
};
