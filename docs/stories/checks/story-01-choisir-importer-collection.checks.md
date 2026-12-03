# Vérifications : Choisir et importer sa collection

## Commandes
$ npx tsc --noEmit
$ node --test src/import/importer.test.mjs

## Observable
- Au premier lancement, l'onboarding propose LEGO Star Wars et grise les quatre autres catégories avec « base non disponible ».
  - Vérifié par : à l'écran, lancer l'app sur une installation neuve
- Après validation, la liste montre 1 089 sets, tous « manquant ».
  - Vérifié par : `src/import/importer.test.mjs` : test « importer le fichier crée 1089 objets tous manquant », lancé par `$ node --test src/import/importer.test.mjs`
- Réimporter le même fichier laisse 1 089 sets et garde un set « possédé ».
  - Vérifié par : `src/import/importer.test.mjs` : test « réimporter le même fichier garde 1089 objets et le statut possede », lancé par `$ node --test src/import/importer.test.mjs`
- Un objet sans nom est ignoré et le compte rendu dit « 1 objets ignorés ».
  - Vérifié par : `src/import/importer.test.mjs` : test « un objet sans nom est ignoré et compté », lancé par `$ node --test src/import/importer.test.mjs`
- Sur écriture impossible, l'import annule tout et renvoie « Espace insuffisant : libérez de la place puis réessayez ».
  - Vérifié par : `src/import/importer.test.mjs` : test « une panne d'écriture annule la transaction entière », lancé par `$ node --test src/import/importer.test.mjs`
- Taper « x-wing » ou « 7140 » affiche les sets correspondants en moins d'une seconde.
  - Vérifié par : à l'écran, saisir les deux requêtes dans la recherche
- La liste de 1 089 sets défile sans à-coup et reste présente après relance.
  - Vérifié par : à l'écran, défiler jusqu'en bas puis fermer et rouvrir l'app
