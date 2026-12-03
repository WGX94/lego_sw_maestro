# Vérifications : Marquer statut et champs libres

## Commandes
$ npx tsc --noEmit
$ node --test src/statut/champs.test.mjs

## Observable
- Toucher « Possédé » sur un set manquant, depuis la liste, change son statut et il reste après relance.
  - Vérifié par : à l'écran, toucher « Possédé » puis fermer et rouvrir l'app
- Wishlist est disponible depuis la liste et la fiche ; chaque statut s'affiche en texte.
  - Vérifié par : à l'écran, passer un set en wishlist depuis chaque écran
- Un set sans action est « manquant » ; choisir le statut déjà actif ne change rien.
  - Vérifié par : `src/statut/champs.test.mjs` : test « statut par défaut manquant et statut actif inchangé », lancé par `$ node --test src/statut/champs.test.mjs`
- Un commentaire de 2 000 caractères est accepté, 2 001 est refusé.
  - Vérifié par : `src/statut/champs.test.mjs` : test « commentaire de 2000 caractères accepté et 2001 refusé », lancé par `$ node --test src/statut/champs.test.mjs`
- 12,50 € est stocké 1250 ; 0 est accepté, un montant négatif refusé.
  - Vérifié par : `src/statut/champs.test.mjs` : test « prix payé 12,50 donne 1250 centimes, 0 accepté, négatif refusé », lancé par `$ node --test src/statut/champs.test.mjs`
- Repasser en « manquant » conserve le prix payé et les champs libres.
  - Vérifié par : `src/statut/champs.test.mjs` : test « repasser en manquant conserve les champs libres », lancé par `$ node --test src/statut/champs.test.mjs`
- Lieu, vendeur, prix, contexte et commentaires saisis sont encore là après relance.
  - Vérifié par : à l'écran, remplir les cinq champs puis relancer l'app
