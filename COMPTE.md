# Compte et synchronisation entre appareils

L'appli n'a pas de mot de passe : un **code de connexion secret** (24 caractères) relie tes appareils.

## À faire une fois : publier les nouvelles règles Firebase

Console Firebase, projet **bastide**, **Firestore Database**, onglet **Règles** : remplace tout par le contenu du fichier
`firestore.rules` de ce dépôt, puis **Publier**. Sans ça, l'appli affiche « règles Firebase à publier » et ne synchronise pas.

## Créer le compte (sur l'appareil qui a déjà tes données)

Accueil, carte **Mon compte**, **Créer mon compte**. Puis **Envoyer le lien de connexion** (ou **Copier le code**).

## Connecter un autre appareil (iPad…)

1. Ouvre le lien reçu dans Safari et installe l'appli (la page d'installation te laisse copier le lien de connexion).
2. Ouvre l'appli depuis son icône, carte **Mon compte**, touche **Coller**, puis **Me connecter**.

## Ce qui est synchronisé

Stats et totaux, série, défis du jour joués, records, historique des séances, banque de questions, duel
(le même joueur sur tous tes appareils) et réglages de jeu. Le thème et le son restent propres à chaque appareil.
Les notifications aussi : à activer sur chaque appareil.

## Sécurité

Le code donne accès à tout le compte : ne le partage avec personne. « Me déconnecter » arrête la synchronisation sur
l'appareil sans effacer ses données.
