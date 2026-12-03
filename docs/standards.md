# Conventions : CollecTrack

## Langage et versions
- Node 20 ou plus, TypeScript 5 en mode `strict`, React 18, Vite 5, sql.js 1.x, @tanstack/react-virtual 3.
- Scripts de `package.json` : `dev` (`vite`), `build` (`tsc -b && vite build`), `preview` (`vite preview`). Toute nouvelle commande passe par un script déclaré.

## Style de code
- Noms métier en français, comme le PRD : `objets`, `statut`, `numero_set`, `proposerCarte()`. Termes techniques standards en anglais (`props`, `ref`).
- Composants en fonctions, un composant exporté par fichier, nom de fichier = nom du composant (`Fiche.tsx`).
- Montants en centimes entiers (`*_centimes`), jamais en flottants. Dates en texte `AAAA-MM-JJ`.
- Fonctions pures dans `src/metier/`. Aucune requête SQL hors de `src/db/`.
- Messages affichés en français, avec ce que l'utilisateur doit faire (« Espace insuffisant : libérez de la place puis réessayez »).

## Organisation des fichiers
- `src/db/` : ouverture, migrations, `ecrire()`, requêtes préparées par table.
- `src/metier/` : import, `etatChamp()`, cote, export, `proposerCarte()`, `estHttps()`.
- `src/ecrans/` : une route par fichier. `src/composants/` : éléments réutilisés.
- Source des données : `output/lego_star_wars.json`, importé en lecture seule.
- Nouvelle colonne ou table : ajoutez une entrée à `src/db/migrations.ts` et incrémentez `user_version`. Ne modifiez jamais une migration déjà livrée.

## Tests
Tests : ceux que les contrats nomment, au minimum.
- Chaque contrat de tâche nomme la vérification qui prouve chaque promesse. Exécutez-la telle qu'il l'écrit.
- `npm run build` doit passer sans erreur de type avant de déclarer une tâche finie.
- Vérification dans l'app : lancez `npm run dev`, ouvrez l'adresse affichée, suivez le scénario du contrat. Pour repartir d'une base vide, supprimez la clé `collecttrack.db` dans IndexedDB (outils du navigateur).

## Ce qu'il ne faut jamais faire
- Écrire en base hors de `ecrire()` : toute écriture passe par une transaction annulable.
- Afficher un champ du catalogue sans passer par `etatChamp()` et `ChampSource`.
- Construire l'export par exclusion : listez les champs autorisés (`numero_set`, `statut`).
- Lire ou exporter `champs_prives` hors de la fiche de l'objet.
- Ouvrir ou charger une URL sans `estHttps()`.
- Écrire une clé d'API, un mot de passe ou un jeton dans le dépôt.
- Inventer une valeur absente du fichier : affichez « à vérifier ».
- Signaler un statut ou « à vérifier » par la couleur seule : ajoutez texte et `aria-label`.
- Modifier `docs/brief.md`, `docs/produit.md` ou `docs/prd.md` sans demande explicite.
