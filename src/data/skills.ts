import type { SkillGroup } from "./types";

export const skillsSection = {
  kicker: "// compétences",
  title: "Du backend à la cybersécurité, en passant par l’IA",
  sub: "Six domaines que je mobilise ensemble sur chaque projet : backend, interfaces web et mobile, DevOps, données, intelligence artificielle et cybersécurité.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & API",
    icon: "fa-solid fa-server",
    items: [
      { label: "Laravel (PHP) · Sanctum" },
      { label: "Python · FastAPI" },
      { label: "Node.js" },
      { label: "API REST" },
      { label: "JWT · contrôle d’accès par rôles" },
    ],
  },
  {
    title: "Interfaces web & mobile",
    icon: "fa-brands fa-react",
    items: [
      { label: "React · Vite" },
      { label: "Next.js" },
      { label: "Tailwind CSS" },

      { label: "JavaScript · TypeScript" },
      { label: "Flutter · Dart", note: "avancé" },
      { label: "HTML / CSS" },
    ],
  },
  {
    title: "DevOps & déploiement",
    icon: "fa-brands fa-docker",
    items: [
      { label: "Docker · Docker Compose" },
      { label: "CI/CD — GitHub Actions" },
      { label: "Render · Vercel · Cloudflare Workers" },
      { label: "Hébergement cPanel · Apache · HTTPS" },
      { label: "Tests automatisés (pytest, PHPUnit)" },
      { label: "Git / GitHub" },
      { label: "Jenkins" },
      { label: "Kubernetes" },
      { label: "Terraform · Ansible" },
    ],
  },
  {
    title: "Bases de données",
    icon: "fa-solid fa-database",
    items: [
      { label: "PostgreSQL · SQLAlchemy" },
      { label: "pgvector (recherche vectorielle)" },
      { label: "MySQL" },
      { label: "Neon (serverless)" },
      { label: "Firebase / Firestore" },
      { label: "MongoDB" },
    ],
  },
  {
    title: "IA & RAG",
    icon: "fa-solid fa-brain",
    items: [
      { label: "LLM — Groq, LangChain" },
      { label: "RAG : recherche hybride, citations vérifiées" },
      { label: "Embeddings · pgvector" },
      { label: "Extraction structurée par LLM" },
      { label: "OCR Tesseract" },
      { label: "Machine learning · explicabilité des modèles" },
      { label: "Pipelines de données" },
      { label: "Détection d’anomalies" },
      { label: "MLOps · évaluation de modèles" },
    ],
  },
  {
    title: "Cybersécurité & CTI",
    icon: "fa-solid fa-shield-halved",
    items: [
      { label: "Cyber Threat Intelligence" },
      { label: "MITRE ATT&CK" },
      { label: "STIX 2.1 · TAXII 2.1 · TheHive" },
      { label: "Score de risque explicable" },
      { label: "Sécurité applicative : RBAC, audit, Argon2" },
      { label: "pip-audit · bandit · scan de secrets" },
      { label: "pfSense · ModSecurity" },
      { label: "Kali Linux · Nmap (tests en laboratoire)" },
      { label: "SIEM — Wazuh · ELK" },
    ],
  },
];
