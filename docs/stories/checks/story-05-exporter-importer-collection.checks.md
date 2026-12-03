# Vérifications : Exporter et importer une collection

## Commandes
$ npx tsc --noEmit
$ node --test src/communaute/export.test.mjs

## Observable
- « Exporter » produit `collecttrack-AAAAMMJJ.json` que vous pouvez partager.
  - Vérifié par : à l'écran, exporter puis ouvrir le fichier
- Le fichier ne contient que `version`, `categorie`, `numero_set` et `statut`, même avec un prix payé saisi.
  - Vérifié par : `src/communaute/export.test.mjs` : test « l'export ne contient que version, categorie, numero_set et statut », lancé par `$ node --test src/communaute/export.test.mjs`
- Une carte manuelle sans source est absente du fichier.
  - Vérifié par : `src/communaute/export.test.mjs` : test « une carte manuelle sans source n'est pas exportée », lancé par `$ node --test src/communaute/export.test.mjs`
- Importer un fichier où 7140 est possédé le passe en wishlist chez vous.
  - Vérifié par : `src/communaute/export.test.mjs` : test « un set possédé par l'autre passe en wishlist », lancé par `$ node --test src/communaute/export.test.mjs`
- Un set que vous possédez n'est pas rétrogradé ; un set en wishlist reste tel quel.
  - Vérifié par : `src/communaute/export.test.mjs` : test « possédé et wishlist ne sont jamais rétrogradés », lancé par `$ node --test src/communaute/export.test.mjs`
- Importer deux fois le même fichier n'ajoute rien au second passage.
  - Vérifié par : `src/communaute/export.test.mjs` : test « le second import du même fichier n'ajoute rien », lancé par `$ node --test src/communaute/export.test.mjs`
- Un JSON invalide, une version inconnue ou un fichier de plus de 5 Mo est refusé en entier.
  - Vérifié par : `src/communaute/export.test.mjs` : test « fichier invalide, version inconnue ou trop gros refusé sans écriture », lancé par `$ node --test src/communaute/export.test.mjs`
