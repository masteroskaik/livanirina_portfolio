# Portfolio — Razafimahatratra Livanirina Bernardin

Développeur Fullstack Web/Mobile, DevOps & IA. Migration du site HTML/CSS/JS vers **Next.js 16 (App Router) + TypeScript**.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
├── app/          layout.tsx, page.tsx, globals.css, icon.svg, robots.ts, sitemap.ts
├── components/   sections (serveur) + éléments interactifs (client)
├── data/         tout le contenu : about, skills, experience, projects, certifications…
├── hooks/        useReducedMotion
└── lib/          utilitaires (cx, URL du site)
public/assets/    images et CV (PDF)
```

- **Modifier un texte** : éditez `src/data/*.ts` (le gras s'écrit `**comme ceci**`). Section À propos : `src/data/about.ts`.
- **Couleurs / typographies** : variables CSS en tête de `src/app/globals.css`.
- **CV** : remplacez `public/assets/CV-Razafimahatratra-Livanirina-Bernardin.pdf`.
- Les sections sont des composants serveur ; seuls le hero animé, la navigation, la visionneuse, la lightbox et le formulaire sont des composants client.
- Polices auto-hébergées (`@fontsource`) et Font Awesome via npm : aucune dépendance à un CDN.

## Déployer sur Vercel

Importez le dépôt : Next.js est détecté automatiquement, aucun réglage requis.
Optionnel : définir `NEXT_PUBLIC_SITE_URL` (voir `.env.example`) pour les balises Open Graph et le sitemap.

## Notes

- Formulaire de contact : lien `mailto:` côté client, sans serveur.
- Respecte `prefers-reduced-motion` ; navigation clavier (onglets, lightbox avec piège de focus).

## Assistant IA (LangChain + Groq)
- Route : `src/app/api/assistant/route.ts` — flux en continu, limite 8 questions/min/IP, 500 caractères max.
- Base de connaissances : données du portfolio + fichiers `.md`/`.txt` de `src/knowledge/` (README des projets, « À propos »). Recherche BM25 (LangChain text splitters).
- Variable Vercel obligatoire : `GROQ_API_KEY` (optionnel : `GROQ_MODEL`).
- Fournisseurs : `GEMINI_API_KEY` (principal, modèle `gemini-3.5-flash-lite` par défaut, réglable avec `GEMINI_MODEL`), puis `GROQ_API_KEY` en secours. Si le premier échoue ou atteint son quota, l'assistant bascule sur le second.
