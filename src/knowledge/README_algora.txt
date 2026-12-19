Algora M1 IA — application mobile d'apprentissage avec assistant IA

Type : projet personnel, réalisé sous M'Ôskaik Studio (studio fondé par Razafimahatratra Livanirina Bernardin).
Plateforme : application Android (fichier APK à télécharger).
Contexte : cours d'Algorithmique et Complexité du Master 1 Intelligence Artificielle (ENI, Université de Fianarantsoa).

Objectif
Aider les étudiants à réviser le cours d'algorithmique et de complexité sur téléphone, avec un contenu de cours synthétisé, un sommaire et un assistant IA qui répond aux questions du cours.

Fonctionnalités
- Contenu du cours synthétisé et sommaire (table des matières) consultables dans l'application.
- Assistant IA intégré, bilingue français / malgache, qui explique le cours et corrige le pseudocode.
- L'assistant refuse les questions hors sujet : il reste centré sur le cours.
- Coloration syntaxique du pseudocode dans le chat.
- Écran de lancement (splash screen) animé et page de téléchargement à l'image de la marque M'Ôskaik.

Architecture technique
- Application : coque Flutter avec WebView, interface HTML / CSS / JavaScript personnalisée.
- Intelligence artificielle : API Groq (modèle de langage), avec rotation de plusieurs clés d'API pour absorber la charge.
- Backend : serverless sur Cloudflare Workers avec stockage Workers KV.
- Authentification anonyme (aucun compte à créer) et limite de 20 messages par jour et par utilisateur pour maîtriser les coûts et éviter les abus.
- Distribution : page de téléchargement de l'APK, hébergée sur GitHub Pages.

Technologies
Flutter, WebView, HTML, CSS, JavaScript, API Groq, Cloudflare Workers, Workers KV.

Ce que le projet montre
- Capacité à intégrer un assistant IA dans une application mobile avec des garde-fous : restriction au sujet du cours, limites d'usage, clés d'API protégées côté serveur.
- Conception d'un backend léger et peu coûteux (serverless).
- Prise en compte du contexte local : assistant disponible en malgache et en français.

Téléchargement
Page de téléchargement : https://masteroskaik.github.io/algora-download/
