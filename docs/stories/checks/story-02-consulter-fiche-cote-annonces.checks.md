# Vérifications : Consulter fiche, cote et annonces

## Commandes
$ npx tsc --noEmit
$ node --test src/fiche/cote.test.mjs

## Observable
- Toucher un set ouvre sa fiche avec specs, photo (source et licence), histoire et liens de documentation.
  - Vérifié par : à l'écran, ouvrir le set 7140
- Un champ sans source, ou cité dans `a_verifier`, porte le badge texte « à vérifier ».
  - Vérifié par : `src/fiche/cote.test.mjs` : test « un champ sans source ou dans a_verifier est à vérifier », lancé par `$ node --test src/fiche/cote.test.mjs`
- Une cote datée de 366 jours est « ancienne » ; à 365 jours, non.
  - Vérifié par : `src/fiche/cote.test.mjs` : test « une cote de 366 jours est ancienne et celle de 365 jours ne l'est pas », lancé par `$ node --test src/fiche/cote.test.mjs`
- Sans fourchette occasion, la cote vaut « à vérifier », sans prix inventé.
  - Vérifié par : `src/fiche/cote.test.mjs` : test « une fourchette absente donne à vérifier », lancé par `$ node --test src/fiche/cote.test.mjs`
- Un prix de lancement de 29,99 € est stocké 2999 centimes.
  - Vérifié par : `src/fiche/cote.test.mjs` : test « prix_lancement_eur 29.99 donne 2999 centimes », lancé par `$ node --test src/fiche/cote.test.mjs`
- Pour le set 10018, « eBay » ouvre `https://www.ebay.fr/sch/i.html?_nkw=lego+10018` ; Leboncoin, Vinted et BrickLink ouvrent leur lien.
  - Vérifié par : à l'écran, toucher les quatre boutons sur le set 10018
- Un set sans année, sans pièces ou sans image s'affiche, champs vides en « à vérifier ».
  - Vérifié par : à l'écran, ouvrir un set incomplet
