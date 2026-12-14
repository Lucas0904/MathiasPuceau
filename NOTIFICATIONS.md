# Notifications : mode d'emploi (administrateur)

L'appli reçoit des notifications push via **Firebase Cloud Messaging** (gratuit, sans serveur à gérer).
Elles arrivent même quand l'appli est fermée. Sur iPhone : iOS 16.4 minimum, appli installée sur l'écran d'accueil.

## 1. Une seule fois : récupérer la clé Web Push

1. Console Firebase, projet Firebase de Calcul mental, roue dentée, **Paramètres du projet**, onglet **Cloud Messaging**.
2. Section **Configuration Web**, **Certificats Web Push**, bouton **Générer une paire de clés**.
3. Copie la **clé publique** (longue chaîne de lettres et de chiffres) et colle-la dans `index.html`,
   à la ligne `const FCM_VAPID_KEY = "";`. Cette clé est publique, ce n'est pas un secret.

## 2. Chaque utilisateur

Accueil, carte **Options**, touche **Notifications**, puis **Autoriser**. Le bouton « Envoyer une notification test »
vérifie que l'affichage marche sur l'appareil.

## 3. Envoyer une notification (depuis la console Firebase)

Console Firebase, **Messaging** (ou Engager, Messaging), **Nouvelle campagne**, **Notifications Firebase**.

- **Titre et texte** : ce qui s'affiche.
- **Cible** : segment d'utilisateurs, application web de Calcul mental.
- **Planification** :
  - **Maintenant** : envoi immédiat.
  - **Programmé** : une date et une heure.
  - **Récurrent** : tous les jours ou toutes les semaines à l'heure choisie (heure locale de chaque appareil possible).
    C'est la méthode pour les notifications **automatiques**, par exemple un rappel du défi du jour chaque soir.
- **Test sur un seul téléphone** : « Envoyer un message test », puis colle l'identifiant copié dans
  l'appli (Options, Notifications, « Pour l'administrateur », Copier l'identifiant).

## Limites

- Les notifications déclenchées par un événement (par exemple « ton ami a fini le défi ») ne sont pas possibles
  avec la console seule : il faudrait un petit serveur (Cloud Functions, ou un Worker Cloudflare gratuit).
- Une notification récurrente envoie le même texte à tous. Pas de texte différent par personne.
