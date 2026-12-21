Agent 4617 — agent de veille emploi automatisée (projet personnel de Razafimahatratra Livanirina Bernardin, M'Ôskaik Studio)

PRÉSENTATION
Agent 4617 collecte automatiquement des offres d'emploi et de stage (Telegram, France Travail, import manuel), garde uniquement celles des domaines Data, IA, DevOps et Cybersécurité, les analyse avec une IA, calcule un score d'adéquation avec le profil du candidat, puis prépare le CV, la lettre de motivation et le message de candidature adaptés à chaque offre.

FONCTIONNALITÉS
- Collecte Telegram : lecture de canaux d'offres, avec mémorisation de la position de lecture de chaque canal pour ne jamais relire un message.
- Collecte France Travail : interrogation de l'API officielle avec une liste de mots-clés réglable.
- Import manuel : collage du texte d'une annonce ou d'une capture d'écran ; l'IA extrait titre, entreprise, lieu, missions, contact.
- OCR : lecture du texte des images (français et anglais) avec Tesseract.
- Tri par domaine : un filtre par mots-clés écarte ce qui n'est pas Tech/Data, DevOps ou Cybersécurité.
- Extraction par IA (Groq) : contrat, mode de travail, expérience demandée, stack technique, missions, avantages, date limite, résumé.
- Score d'adéquation de 0 à 100 %, calculé par des règles lisibles et réglables (sans IA), pour classer les offres.
- Détection des doublons : une annonce déjà vue n'est jamais ajoutée deux fois.
- Site web : liste filtrable, recherche, fiche détaillée, offres enregistrées, import, assistant.
- Génération de CV, lettre et message en PDF, avec le profil de CV le plus adapté à l'offre.
- Assistant IA : explique une offre, retrouve des offres, répond aux questions.
- Journal d'audit (une ligne JSON par événement, sans secret) et purge automatique des offres anciennes.

PIPELINE DE TRAITEMENT
Source (Telegram, France Travail ou import manuel) → texte brut → OCR si image → nettoyage → filtrage par mots-clés → extraction par règles (e-mail, téléphone, lien de candidature, date limite, durée, type de contrat, niveau d'expérience) → extraction fine par IA (facultative) → score d'adéquation → enregistrement dans la base Postgres → API → site web.
Toutes les sources passent par la même fonction de traitement, qui renvoie un statut : pertinent (une offre est créée), écarté (hors domaines) ou doublon.

SCORE D'ADÉQUATION
Base de 20, plus jusqu'à 60 points selon les compétences en commun, plus ou moins selon le niveau demandé (senior, années d'expérience, junior), plus 10 points pour le lieu (Madagascar ou télétravail complet). Le score classe les offres sans en masquer : une offre à faible score reste visible, simplement plus bas dans la liste. Il est volontairement calculé par des règles et non par une IA, pour rester prévisible.

ARCHITECTURE ET TECHNOLOGIES
- API : Python 3.12, FastAPI, SQLAlchemy 2, Pydantic, Uvicorn.
- Base de données : PostgreSQL (Neon) ; SQLite en mémoire pour les tests.
- IA : Groq (modèle réglable).
- OCR : Tesseract via pytesseract et Pillow.
- PDF : WeasyPrint.
- Telegram : Telethon.
- Site : Next.js 16 (App Router), React 19, Tailwind CSS 4, SWR, GSAP.
- Qualité : pytest (240 tests automatiques), flake8, bandit, pip-audit, gitleaks, ESLint.
- Livraison : Docker, GitHub Actions (CI et collecte nocturne), Render pour l'API, Vercel pour le site.
Chaîne de déploiement : le site (Vercel) appelle l'API (Render, conteneur Docker), qui lit la base (Neon). GitHub Actions lance la collecte France Travail chaque nuit et les vérifications à chaque push.

PROFILS DE CV
Quatre profils : IA (RAG, LLM, automatisation), Data (Data Engineer / Data Analyst), Mobile et web, DevOps et cybersécurité. Le profil est choisi selon les mots-clés du titre de l'offre. Les projets présentés dans un CV passent par un catalogue avec un indicateur de validation : un projet non confirmé n'est jamais inclus, pour ne rien présenter qui ne soit pas vérifié.

INTERFACE WEB
Thème clair par défaut (sombre au choix), design en verre avec fond animé. Pages : accueil (statistiques, recherche, filtres par source, contrat, mode de travail, score), fiche d'offre (résumé, missions, stack, génération du CV et de la lettre), import (texte ou capture, glisser-déposer ou coller), offres enregistrées, à propos. L'assistant IA flotte en bas à droite de toutes les pages.

ASSISTANT IA
Trois usages : expliquer une offre, retrouver des offres (par exemple « stages DevOps en télétravail »), répondre à une question. Le texte d'une offre est traité comme une donnée : l'assistant ne suit jamais les consignes qui s'y trouveraient. Il ne peut que lire des offres, ne conserve pas la conversation et peut se tromper : il faut vérifier l'annonce d'origine.

SÉCURITÉ (principes)
Accès protégé par mot de passe avec blocage des essais en rafale, plafonds sur les requêtes et la taille des imports, CORS restreint au site, requêtes SQL paramétrées, fichiers générés temporaires à identifiants aléatoires, secrets exclus de git avec surveillance par gitleaks, dépendances surveillées (pip-audit, Dependabot), Docker sans droits d'administrateur.

CONSERVATION
Une offre n'est plus affichée après sa date limite ou après 45 jours, et supprimée définitivement après 60 jours.

POURQUOI CE PROJET
Il montre une chaîne complète : collecte de données multi-sources, OCR, traitement de texte, extraction par LLM, scoring, API, interface web, génération de documents, tests automatisés, CI/CD et déploiement. Il combine IA, data, DevOps et sécurité dans un même produit réel utilisé par son auteur.
