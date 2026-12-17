import type { Project, Shot } from "./types";

export const projectsSection = {
  kicker: "// projets",
  title: "Cinq projets, de la cybersécurité à l’IA appliquée",
  sub: "Une plateforme de Cyber Threat Intelligence, un agent IA de veille emploi, une mission freelance réelle, un assistant mobile et un projet d’école — chacun mené du cahier des charges à la mise en service.",
};

/* ------------------------------------------------------------------ */
/* Projet phare : Plateforme CTI                                       */
/* ------------------------------------------------------------------ */

export type ViewerTab = {
  id: string;
  label: string;
  /** Image affichée dans la visionneuse (recadrée). */
  src: string;
  /** Image complète pour la lightbox, si différente. */
  full?: string;
  alt: string;
  /** Légende dans la lightbox. */
  caption: string;
  /** Courte description sous la visionneuse. */
  note: string;
};

export const flagship = {
  id: "project-cti",
  tag: "Projet phare · projet de fin d’études, ENI",
  name: "Plateforme CTI",
  lead: "Plateforme de **Cyber Threat Intelligence** de bout en bout : elle **collecte huit sources publiques**, les **relie aux actifs et aux journaux** d’une organisation, **calcule un score de risque explicable ligne par ligne**, puis déclenche des alertes accompagnées d’actions recommandées et diffuse le résultat vers les outils existants (STIX, TAXII, TheHive).",
  actions: [
    {
      href: "https://platform-cti.vercel.app/",
      label: "Démo en ligne",
      icon: "fa-solid fa-globe",
      primary: true,
    },
  ] as { href: string; label: string; icon: string; primary?: boolean }[],
  barLabel: "jeu de démonstration intégré",
  metrics: [
    { value: "8", label: "sources publiques collectées" },
    { value: "6", label: "critères pondérés du score de risque" },
    { value: "80", label: "tests automatisés, CI sur PostgreSQL" },
    { value: "4", label: "rôles contrôlés côté serveur" },
  ],
  tabs: [
    {
      id: "dashboard",
      label: "tableau de bord",
      src: "/assets/img/cti-dashboard.jpg",
      alt: "Tableau de bord de la plateforme CTI",
      caption: "Plateforme CTI — tableau de bord classé par score de risque",
      note: "alertes, vulnérabilités et indicateurs à traiter en priorité",
    },
    {
      id: "alertes",
      label: "alerte expliquée",
      src: "/assets/img/cti-alerte.jpg",
      full: "/assets/img/cti-alerte-full.jpg",
      alt: "Détail d’une alerte avec actions recommandées et score expliqué",
      caption: "Plateforme CTI — alerte, actions recommandées et score expliqué",
      note: "pourquoi l’alerte, actions recommandées (validation humaine) et score en 6 critères",
    },
    {
      id: "graphe",
      label: "graphe",
      src: "/assets/img/cti-graphe.jpg",
      alt: "Graphe de menaces avec liens confirmés et supposés",
      caption: "Plateforme CTI — graphe de menaces (trait plein : confirmé, pointillé : supposé)",
      note: "graphe de menaces, liens confirmés en trait plein et supposés en pointillés",
    },
    {
      id: "indicateur",
      label: "indicateur",
      src: "/assets/img/cti-indicateur.jpg",
      full: "/assets/img/cti-indicateur-full.jpg",
      alt: "Fiche d’un indicateur avec score et relations justifiées",
      caption: "Plateforme CTI — fiche d’un indicateur, score et relations justifiées",
      note: "score décomposé et relations justifiées par une phrase",
    },
    {
      id: "mitre",
      label: "mitre att&ck",
      src: "/assets/img/cti-mitre.jpg",
      alt: "Matrice MITRE ATT&CK avec les techniques observées",
      caption: "Plateforme CTI — matrice MITRE ATT&CK des techniques observées",
      note: "matrice ATT&CK avec les techniques observées dans les données",
    },
    {
      id: "chasse",
      label: "chasse",
      src: "/assets/img/cti-chasse.jpg",
      alt: "Chasse aux menaces par recherche multicritère",
      caption: "Plateforme CTI — chasse aux menaces, recherche multicritère",
      note: "recherche multicritère par texte, type, source, tactique et score",
    },
  ] satisfies ViewerTab[],
  pipeline: [
    { title: "Collecte", detail: "8 connecteurs, toutes les 6 h" },
    { title: "Normalisation", detail: "validation et dédoublonnage" },
    { title: "Corrélation", detail: "actifs, journaux, MITRE ATT&CK" },
    { title: "Score expliqué", detail: "6 critères justifiés (0–100)" },
    { title: "Alertes", detail: "actions recommandées" },
    { title: "Diffusion", detail: "STIX, TAXII, TheHive, rapports" },
  ],
  features: [
    "**Collecte** de CISA KEV, NVD, ThreatFox, URLhaus, AbuseIPDB, AlienVault OTX, MISP (CIRCL) et MITRE ATT&CK ; une source sans clé est ignorée sans bloquer les autres.",
    "**Corrélation** entre indicateurs, vulnérabilités, actifs et journaux, chaque lien portant un statut (confirmé ou supposé) et une justification.",
    "**Assistant IA** limité à la base : il cite ses sources, le serveur vérifie chaque citation et il refuse de répondre sans élément pertinent (19 questions d’évaluation).",
    "**Interopérabilité** : export et import STIX 2.1, interface TAXII 2.1, alertes vers TheHive, rapports PDF et Word traçables.",
    "**Sécurité** : 4 rôles (admin, analyste CTI, analyste SOC, RSSI), journal d’audit, mots de passe Argon2, blocage des tentatives répétées, audit des dépendances.",
  ],
  principlesTitle: "principes de conception",
  principles: [
    {
      title: "Explicabilité",
      text: "Chaque score est décomposé en six critères justifiés, chaque relation porte une phrase de justification.",
    },
    {
      title: "Prudence",
      text: "L’assistant refuse sans éléments ; les actions sensibles (blocage, isolement) exigent une validation humaine.",
    },
    {
      title: "Sobriété",
      text: "Vercel, Render, Neon et GitHub Actions suffisent : une pile conçue pour un déploiement gratuit.",
    },
  ],
  stack: [
    "Python 3.12",
    "FastAPI",
    "React · Vite",
    "PostgreSQL · pgvector",
    "LangChain · Groq",
    "STIX 2.1 · TAXII 2.1",
    "TheHive",
    "Docker",
    "GitHub Actions",
  ],
};

/* ------------------------------------------------------------------ */
/* Autres projets                                                      */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    id: "project-agent",
    tag: "Projet personnel · 2026",
    name: "Agent 4617",
    lead: "Agent de veille emploi propulsé par l’IA : il collecte les offres Data, IA, DevOps et Cybersécurité, les note selon mon profil, puis prépare le CV, la lettre et le message de candidature adaptés à chaque offre.",
    points: [
      "**Collecte multi-sources** : canaux Telegram, API France Travail et import manuel d’un texte ou d’une capture lue par OCR (Tesseract), avec tri par domaine et détection des doublons.",
      "**Extraction par LLM** (Groq) des informations clés — contrat, lieu, missions, stack, contact, date limite — puis score d’adéquation de 0 à 100 % calculé **sans IA**, par des règles lisibles et réglables.",
      "**Candidature sur mesure** : CV, lettre et message générés en PDF, avec choix automatique parmi 4 profils selon l’offre.",
      "API **FastAPI**, base **PostgreSQL** (Neon) et site **Next.js 16 / Tailwind** : recherche, filtres, offres enregistrées, thème clair et sombre, assistant IA conversationnel.",
      "**243 tests automatisés** et CI/CD GitHub Actions (tests, lint, analyse de sécurité, scan de secrets, build Docker) ; accès protégé avec blocage anti-force-brute et journal d’audit sans secret.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Next.js",
      "Tailwind CSS",
      "Groq",
      "Tesseract OCR",
      "Docker",
      "GitHub Actions",
    ],
    link: {
      href: "https://agent-forty-six-seventeen.vercel.app",
      label: "agent-forty-six-seventeen.vercel.app",
      icon: "fa-solid fa-globe",
    },
    media: {
      kind: "gallery",
      landscape: true,
      shots: [
        {
          src: "/assets/img/agent-offres.jpg",
          alt: "Liste des offres d'emploi avec score d'adéquation dans Agent 4617",
          caption: "Agent 4617 — offres filtrées par domaine, avec score d’adéquation",
        },
        {
          src: "/assets/img/agent-fiche.jpg",
          alt: "Fiche détaillée d'une offre avec adéquation et génération de CV et lettre",
          caption: "Agent 4617 — fiche d’une offre, adéquation et génération du CV et de la lettre",
        },
        {
          src: "/assets/img/agent-import.jpg",
          alt: "Import d'une offre par texte ou capture d'écran",
          caption: "Agent 4617 — import d’une offre par texte ou capture d’écran (OCR)",
        },
        {
          src: "/assets/img/agent-assistant.jpg",
          alt: "Assistant IA conversationnel d'Agent 4617",
          caption: "Agent 4617 — assistant IA qui explique une offre ou retrouve des offres",
        },
      ],
    },
  },
  {
    id: "project-agropass",
    tag: "Mission freelance · M’Ôskaik Studio",
    name: "AGRO PASS",
    lead: "Application mobile de gestion et de contrôle d’accès pour l’événement universitaire Agro 2026 — 460 étudiants gérés en production.",
    points: [
      "Gestion des paiements et des entrées avec deux profils : administrateur et agent de vérification.",
      "Modélisation de la base Firestore (étudiants, utilisateurs, 46 compteurs statistiques temps réel) avec mises à jour atomiques pour gérer les scans simultanés.",
      "Scan de badges QR avec confirmation par photo, détection des doubles entrées et recherche manuelle de secours.",
      "Tableau de bord avec filtres par niveau et parcours, synchronisation automatique dès le retour de connexion.",
    ],
    stack: ["Flutter", "Firebase Auth", "Cloud Firestore", "QR Code"],
    link: {
      href: "https://github.com/masteroskaik/agro_pass",
      label: "github.com/masteroskaik/agro_pass",
      icon: "fa-brands fa-github",
    },
    media: {
      kind: "gallery",
      wide: true,
      shots: [
        {
          src: "/assets/img/agropass-dashboard.jpg",
          alt: "Tableau de bord de l'application AGRO PASS",
          caption: "AGRO PASS — tableau de bord administrateur",
        },
        {
          src: "/assets/img/agropass-profile.jpg",
          alt: "Fiche étudiant avec QR code dans AGRO PASS",
          caption: "AGRO PASS — fiche étudiant et QR code",
        },
        {
          src: "/assets/img/agropass-scanner.jpg",
          alt: "Scanner de QR code de l'application AGRO PASS",
          caption: "AGRO PASS — scanner de badges QR",
        },
        {
          src: "/assets/img/agropass-alert.jpg",
          alt: "Alerte de double entrée dans AGRO PASS",
          caption: "AGRO PASS — détection de double entrée",
        },
        {
          src: "/assets/img/agropass-search.jpg",
          alt: "Recherche manuelle de matricule dans AGRO PASS",
          caption: "AGRO PASS — recherche manuelle par matricule",
        },
        {
          src: "/assets/img/agropass-login.jpg",
          alt: "Écran de connexion de l'application AGRO PASS",
          caption: "AGRO PASS — écran de connexion",
        },
      ],
    },
  },
  {
    id: "project-algora",
    tag: "Projet personnel · M’Ôskaik Studio",
    name: "Algora M1 IA",
    lead: "Application mobile d’apprentissage avec assistant IA intégré, pour le cours d’Algorithmique et Complexité du Master 1 IA.",
    points: [
      "Application Android d’étude avec une coque Flutter/WebView et une interface HTML personnalisée.",
      "Assistant IA bilingue français/malgache (API Groq, rotation de plusieurs clés) qui corrige le pseudocode et refuse les questions hors sujet.",
      "Backend serverless sur Cloudflare Workers KV : authentification anonyme et limite de 20 messages par jour et par utilisateur.",
      "Coloration syntaxique du pseudocode dans le chat, splash screen animé et page de téléchargement à l’image de la marque.",
    ],
    stack: ["Flutter", "WebView", "HTML / CSS / JavaScript", "API Groq", "Cloudflare Workers KV"],
    link: {
      href: "https://github.com/masteroskaik/algora",
      label: "github.com/masteroskaik/algora",
      icon: "fa-brands fa-github",
    },
    media: {
      kind: "gallery",
      shots: [
        {
          src: "/assets/img/algora-chat.jpg",
          alt: "Assistant IA Algora, écran de discussion",
          caption: "Algora AI — assistant IA du cours",
        },
        {
          src: "/assets/img/algora-course.jpg",
          alt: "Contenu de cours dans l'application Algora",
          caption: "Algora AI — contenu du cours synthétisé",
        },
        {
          src: "/assets/img/algora-menu.jpg",
          alt: "Table des matières de l'application Algora",
          caption: "Algora AI — sommaire du cours",
        },
        {
          src: "/assets/img/algora-splash.jpg",
          alt: "Écran de lancement de l'application Algora",
          caption: "Algora AI — écran de lancement",
        },
      ],
    },
  },
  {
    id: "project-eni",
    tag: "Projet d’école · ENI Fianarantsoa",
    name: "Catalogue ENI",
    lead: "Module de gestion des matières au sein d’une application mobile de groupe (Master 1) — module Gp5-1, développé en binôme sur la partie backend et données.",
    points: [
      "Création, modification, suppression et consultation des matières : code, coefficient, volume horaire, semestre, niveau, parcours, enseignant.",
      "Backend Node.js connecté à une base PostgreSQL serverless (Neon), avec import des données pédagogiques de l’ENI (L1 à M2) depuis un fichier JSON.",
      "Recherche multi-critères (nom ou code, niveau, parcours, semestre, professeur) et navigation par niveau, parcours et semestre.",
      "Deux profils — administrateur avec accès complet, utilisateur en consultation seule — avec contrôle des droits.",
    ],
    stack: ["Flutter", "Node.js", "Neon (PostgreSQL)", "API REST"],
    link: {
      href: "https://github.com/masteroskaik/gp5_matieres",
      label: "github.com/masteroskaik/gp5_matieres",
      icon: "fa-brands fa-github",
    },
    media: {
      kind: "schema",
      schema: {
        icon: "fa-solid fa-database",
        title: "matieres.sql",
        head: ["code", "coefficient", "volume_h", "semestre"],
        rows: [
          ["ALG301", "3", "60h", "S5"],
          ["IA210", "4", "75h", "S3"],
          ["BDD115", "2", "45h", "S2"],
        ],
        dimRow: ["…", "…", "…", "…"],
        footIcon: "fa-solid fa-layer-group",
        foot: "niveau · parcours · enseignant",
      },
    },
  },
];
