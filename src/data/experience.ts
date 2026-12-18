import type { Shot } from "./types";

export const experience = {
  kicker: "// expérience",
  title: "Du code à la mise en production, en entreprise",
  sub: "Un stage professionnel en développement web et DevOps, centré sur un site complet livré et déployé.",
  entries: [
    {
      date: "21 août — 21 sept. 2026",
      place: "Andohanofotsy · en présentiel",
      tag: "Stage de perfectionnement d’un mois · Développeur Web & DevOps",
      company: "Anosy TV et Radiocommunications",
      lead: "Radio FM, télévision et maintenance de stations à Madagascar. Projet d’entreprise : conception et mise en ligne du **site web de l’entreprise**, avec sa vitrine publique et son espace d’administration.",
      points: [
        "Développement du backend avec **Laravel** : logique métier, base de données **MySQL**, API REST authentifiée avec **Sanctum** et espace d’administration.",
        "Réalisation des interfaces avec **React** : vitrine publique et interface d’administration.",
        "Écriture de **tests automatisés (PHPUnit)** pour sécuriser les évolutions.",
        "Conteneurisation de l’application avec **Docker** et **Docker Compose**.",
        "Mise en place d’un **pipeline CI/CD (GitHub Actions)** pour automatiser tests et livraison.",
        "**Déploiement en production** sur hébergement cPanel : configuration Apache (.htaccess), **HTTPS** et sécurité web.",
        "**Diagnostic d’incidents** lors de la mise en ligne et de la mise en production.",
      ],
      stack: ["Laravel", "Sanctum", "MySQL", "React", "PHPUnit", "Docker Compose", "GitHub Actions", "cPanel · HTTPS"],
      link: {
        href: "https://www.anosytvradiocommunications.com/",
        label: "anosytvradiocommunications.com",
        icon: "fa-solid fa-globe",
      },
      certificate: {
        src: "/assets/img/cert-stage-atr.jpg",
        alt: "Certificat de réussite du stage Développeur Web et DevOps chez Anosy TV et Radiocommunications",
        caption:
          "Certificat de réussite — stage Développeur Web & DevOps, ATR (septembre 2026)",
        title: "Certificat de réussite",
        issuer: "Stage Développeur Web & DevOps — ATR",
      } satisfies Shot & { title: string; issuer: string },
    },
  ],
};
