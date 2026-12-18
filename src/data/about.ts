/**
 * Section « À propos » — rédigée pour un lecteur recruteur / client :
 * positionnement net, périmètre d'intervention, preuves vérifiables dans les projets.
 * Le gras s'écrit **comme ceci** (rendu par <RichText />).
 */
export const about = {
  kicker: "// à propos",
  title: "Concevoir, conteneuriser, livrer",
  badge: "Fondateur — M’Ôskaik Studio",
  lead:
    "Développeur fullstack, je prends en charge le cycle de vie complet d’une application : **modélisation des données**, **API**, interfaces web et mobiles, puis **industrialisation** et mise en production. Fondateur de **M’Ôskaik Studio**, j’interviens en mission freelance comme sur des projets internes.",
  paragraphs: [
    "Mon axe de spécialisation est l’**IA appliquée** et la **cybersécurité** : intégration de LLM, architectures **RAG** à citations vérifiées et **Cyber Threat Intelligence**. Ma plateforme CTI collecte huit sources publiques, calcule un score de risque explicable et alerte avec des actions recommandées ; Agent 4617 automatise une veille emploi de la collecte à la candidature.",
    "Master 1 Intelligence Artificielle, parcours Objets connectés et cybersécurité, à l’ENI (Université de Fianarantsoa). Ce cursus est complété par des certifications ciblées en développement, cybersécurité et machine learning.",
  ],
  pillars: [
    {
      icon: "fa-solid fa-compass-drafting",
      title: "Concevoir",
      text: "Backend Laravel ou FastAPI, modélisation PostgreSQL, MySQL et Firestore, API REST sécurisées (JWT, accès par rôles), interfaces React, Next.js et Flutter.",
    },
    {
      icon: "fa-brands fa-docker",
      title: "Conteneuriser",
      text: "Environnements reproductibles avec Docker, tests automatisés (243 sur Agent 4617, 80 sur la plateforme CTI) et pipelines CI/CD avec analyse de sécurité.",
    },
    {
      icon: "fa-solid fa-rocket",
      title: "Livrer",
      text: "Mise en production sur Render, Vercel, Cloudflare Workers ou hébergement cPanel — dont une application utilisée par 460 personnes lors d’un événement en direct.",
    },
  ],
  facts: [
    {
      icon: "fa-solid fa-graduation-cap",
      label: "Formation",
      value: "Master 1 Intelligence Artificielle, parcours Objets connectés et cybersécurité — ENI, Université de Fianarantsoa (en cours)",
    },
    {
      icon: "fa-solid fa-briefcase",
      label: "Activité",
      value: "Fondateur de M’Ôskaik Studio — développement freelance web, mobile, IA et sécurité",
    },
    {
      icon: "fa-solid fa-location-dot",
      label: "Localisation",
      value: "Fianarantsoa, Madagascar",
    },
    {
      icon: "fa-solid fa-language",
      label: "Langues de travail",
      value: "Français (DELF B2), anglais technique, malgache (langue maternelle)",
    },
  ],
  watch: {
    label: "Veille & apprentissage continu",
    items: [
      { icon: "fa-solid fa-satellite-dish", text: "Veille technologique et IA" },
      { icon: "fa-solid fa-book", text: "Lecture scientifique et technique" },
      { icon: "fa-solid fa-shield-halved", text: "Cybersécurité (CTI, CVE, MITRE ATT&CK)" },
    ],
  },
};
