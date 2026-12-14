# Compte et connexion

Deux façons d'avoir un compte, qui synchronisent toutes deux tes données entre appareils.

## 1. Connexion par e-mail ou Google (recommandé)

Au premier lancement, l'appli affiche un portail : **Se connecter**, **Créer un compte**, **Continuer avec Google**,
ou **Continuer sans compte** (les données restent alors sur l'appareil). On peut aussi se connecter plus tard depuis
**Mon compte**.

- Les données sont dans `users/<ton identifiant>`, lisibles et modifiables **uniquement par toi une fois connecté**.
- « Mot de passe oublié » envoie un e-mail de réinitialisation.
- « Me déconnecter » efface les données de l'appareil (elles restent dans le compte et reviennent à la reconnexion).
  Quelqu'un d'autre qui se connecte ensuite sur le même appareil ne voit rien de ton compte.
- Si l'appareil contient des données d'un autre compte, l'appli demande de les ajouter ou de les effacer.
- La connexion Google peut ne pas marcher dans l'appli installée sur iPhone ou iPad : l'e-mail marche partout.
- Pour rendre la connexion **obligatoire**, mets `LOGIN_REQUIRED = true` dans `index.html`.

### À faire une fois dans la console Firebase (le projet Firebase de Calcul mental)

1. **Authentication**, **Commencer** (Get started), onglet **Sign-in method** :
   - active **E-mail/Mot de passe** ;
   - active **Google** (choisis ton adresse e-mail d'assistance du projet).
2. **Authentication**, **Paramètres**, **Domaines autorisés** : ajoute `lucas0904.github.io`.
3. **Firestore Database**, **Règles** : remplace tout par le contenu du fichier `firestore.rules`, puis **Publier**.

Tant que ces trois étapes ne sont pas faites, l'appli affiche « ce mode de connexion n'est pas encore activé »,
« ce site n'est pas encore autorisé » ou « règles Firebase à publier ».

### Passer d'un ancien compte par code à la connexion

Mon compte, **Passer à une connexion e-mail ou Google**. Les données du code et celles de l'appareil sont réunies
dans le nouveau compte, sans rien perdre.

## 2. Ancien système : code de connexion secret

Toujours disponible dans **Mon compte**, bloc « Utiliser un code de connexion (ancien système) ».
Un code de 24 caractères relie tes appareils ; il donne accès à tout le compte, ne le partage avec personne.

## Détail de l'ancien système (code secret)

L'appli n'a pas de mot de passe : un **code de connexion secret** (24 caractères) relie tes appareils.

## À faire une fois : publier les nouvelles règles Firebase

Console Firebase, projet Firebase de Calcul mental, **Firestore Database**, onglet **Règles** : remplace tout par le contenu du fichier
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
