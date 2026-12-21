export const site = {
  name: "Razafimahatratra Livanirina Bernardin",
  initials: "LB",
  role: "Développeur Fullstack Web/Mobile, DevOps & IA",
  studio: "M’Ôskaik Studio",
  location: "Fianarantsoa, Madagascar",
  email: "masteroskaik@gmail.com",
  phoneHref: "tel:+261348619221",
  phoneLabel: "034 86 192 21 · 033 35 130 05",
  github: "https://github.com/masteroskaik",
  githubLabel: "github.com/masteroskaik",
  cv: "/assets/CV-Razafimahatratra-Livanirina-Bernardin.pdf",
  description:
    "Portfolio de Razafimahatratra Livanirina Bernardin, développeur fullstack web et mobile (Laravel, React, Flutter), DevOps (Docker, CI/CD), IA appliquée (LLM, RAG) et Cyber Threat Intelligence à Fianarantsoa, Madagascar.",
  ogDescription:
    "Laravel, React, Flutter, Docker, CI/CD, IA appliquée et Cyber Threat Intelligence. Du cahier des charges au déploiement.",
} as const;

export const navItems = [
  { id: "about", label: "à propos" },
  { id: "skills", label: "compétences" },
  { id: "experience", label: "expérience" },
  { id: "projects", label: "projets" },
  { id: "certifications", label: "certifications" },
  { id: "contact", label: "contact" },
] as const;

export const heroRoles = [
  "Développeur Fullstack Web & Mobile",
  "DevOps — Docker, CI/CD, déploiement",
  "IA appliquée — LLM, RAG, agents",
  "Cybersécurité — Cyber Threat Intelligence",
  "Fondateur — M’Ôskaik Studio",
];

export type CodeToken = { text: string; cls: "k" | "n" | "s" | "p" };

/** Chaque ligne du « profil.json » affiché dans le terminal du hero. */
export const heroCode: CodeToken[][] = [
  [
    { text: "const", cls: "k" },
    { text: " dev = {", cls: "p" },
  ],
  [
    { text: "  role", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '"Fullstack Web/Mobile, DevOps & IA"', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  studio", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '"Fondateur — M\'Ôskaik Studio"', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  backend", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["Laravel", "FastAPI", "Node.js"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  front", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["React", "Next.js", "Flutter"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  bases", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["PostgreSQL", "MySQL", "Firebase", "MongoDB"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  devops", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["Docker", "Kubernetes", "Terraform",', cls: "s" },
  ],
  [
    { text: '    "Jenkins", "GitHub Actions"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  ia", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["LLM", "RAG", "Machine Learning",', cls: "s" },
  ],
  [
    { text: '    "MLOps", "Agents"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  cyber", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '["CTI", "pfSense", "ModSecurity", "Kali", "SIEM"]', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  projets", cls: "n" },
    { text: ": ", cls: "p" },
    { text: "4", cls: "n" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  location", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '"Fianarantsoa, Madagascar"', cls: "s" },
    { text: ",", cls: "p" },
  ],
  [
    { text: "  status", cls: "n" },
    { text: ": ", cls: "p" },
    { text: '"disponible"', cls: "s" },
  ],
  [{ text: "};", cls: "p" }],
];

export const heroStats = [
  { value: 4, suffix: "", label: "projets, web, mobile, IA et cybersécurité" },
  { value: 243, suffix: "", label: "tests automatisés — Agent 4617" },
  { value: 460, suffix: "", label: "étudiants gérés en production — AGRO PASS" },
];
