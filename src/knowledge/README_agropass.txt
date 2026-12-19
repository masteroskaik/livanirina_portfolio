AGRO PASS — application mobile de gestion et de contrôle d'accès pour un événement universitaire

Type : mission freelance réalisée sous M'Ôskaik Studio (studio fondé par Razafimahatratra Livanirina Bernardin).
Événement : Agro 2026, événement universitaire.
Mise en production : l'application a été utilisée en direct pendant l'événement, avec 460 étudiants gérés.

Objectif
Remplacer les listes papier par un outil mobile pour encaisser et suivre les paiements, puis contrôler les entrées à l'événement de façon rapide et fiable.

Profils d'utilisateurs
- Administrateur : suit les paiements et les statistiques, gère les étudiants et les utilisateurs.
- Agent de vérification : scanne les badges à l'entrée.

Fonctionnalités
- Gestion des paiements et des entrées.
- Badge QR code pour chaque étudiant, avec fiche étudiant.
- Scan des badges QR avec confirmation par photo.
- Détection des doubles entrées, avec alerte visible immédiatement.
- Recherche manuelle par matricule en secours, si un QR code est illisible.
- Tableau de bord administrateur avec filtres par niveau et par parcours.
- Synchronisation automatique dès que la connexion revient (utile quand le réseau est instable).

Architecture technique
- Application mobile Flutter.
- Authentification : Firebase Auth.
- Base de données : Cloud Firestore. Modélisation des étudiants, des utilisateurs et de 46 compteurs statistiques mis à jour en temps réel.
- Mises à jour atomiques des compteurs, pour que plusieurs agents puissent scanner en même temps sans fausser les statistiques.

Technologies
Flutter, Firebase Auth, Cloud Firestore, QR Code.

Ce que le projet montre
- Un projet livré et utilisé en conditions réelles, avec 460 utilisateurs concernés.
- Rigueur sur la fiabilité des données : accès concurrents, détection des doublons, travail avec une connexion instable.
- Modélisation d'une base NoSQL orientée statistiques en temps réel.
- Conduite d'une mission pour un client, du besoin à la mise en production.

Remarque
Le code source de ce projet n'est pas publié.
