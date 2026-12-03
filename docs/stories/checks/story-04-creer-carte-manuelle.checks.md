# Vérifications : Créer une carte manuelle

## Commandes
$ npx tsc --noEmit
$ node --test src/carte/carte.test.mjs

## Observable
- « Nouvelle carte » avec un numéro valide et un nom crée un objet qui apparaît dans la liste.
  - Vérifié par : à l'écran, créer la carte « 99999 Prototype test »
- Le numéro `AB CD` ne crée rien et renvoie « Numéro de set invalide : 2 à 12 lettres ou chiffres ».
  - Vérifié par : `src/carte/carte.test.mjs` : test « un numéro hors format est refusé avec le message de format », lancé par `$ node --test src/carte/carte.test.mjs`
- La saisie « 7140 prototype » donne le motif « prototype » et « clé déjà existante : ouvrir la fiche 7140 ».
  - Vérifié par : `src/carte/carte.test.mjs` : test « 7140 prototype donne le motif prototype et la clé existante », lancé par `$ node --test src/carte/carte.test.mjs`
- Les motifs viennent de la liste fixe ; à défaut, « trop peu de sources ».
  - Vérifié par : `src/carte/carte.test.mjs` : test « sans motif reconnu le motif est trop peu de sources », lancé par `$ node --test src/carte/carte.test.mjs`
- Année 1899 et pièces 0 sont refusées ; 1900, 1 pièce et l'année courante + 1 sont acceptées.
  - Vérifié par : `src/carte/carte.test.mjs` : test « bornes année et pièces », lancé par `$ node --test src/carte/carte.test.mjs`
- Chaque champ proposé par l'IA porte « proposé par l'IA, à vérifier » jusqu'à ce que vous le remplaciez par une source.
  - Vérifié par : à l'écran, lire la proposition puis saisir une source sur un champ
- Supprimer une carte manuelle la retire avec ses champs libres, après confirmation seulement.
  - Vérifié par : à l'écran, supprimer en confirmant puis en annulant
