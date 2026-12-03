# CollecTrack · LEGO Star Wars · parcours Maestro

Application de suivi de collection LEGO Star Wars générée par une équipe d'agents IA (Maestro), dans le cadre de l'exercice CollecTrack.

## Lancer l'application
```bash
npm install
npm run dev      # puis ouvrir l'adresse affichée
```
Page de présentation (étape marketing de Maestro) :
```bash
cd marketing/landing && npm install && npm run dev
```

## Contenu
- `SPEC.md` (= `docs/prd.md`) : la spécification validée avant le code
- `docs/` : architecture, stories, critères de vérification et preuves
- `src/` : code de l'application (React + Vite + sql.js)
- `output/lego_star_wars.json` : base de 1 089 sets produite par `build_collection.py` (source Rebrickable)
- `marketing/landing/` : page de présentation

## Limites constatées (pour le rapport comparatif)
- App web (Vite), et non Expo comme l'annonçait la spec
- Mode « prototype rapide » : aucun test automatisé
- Stories 1 à 3 réalisées ; carte manuelle (IA) et communauté non codées
- Les photos des sets ne s'affichent que sur la fiche d'un set, pas dans la liste ; la page de présentation n'utilise que des illustrations SVG

LEGO® est une marque du groupe LEGO, qui ne parraine ni n'approuve ce projet.
