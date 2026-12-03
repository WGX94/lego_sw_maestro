# Architecture : CollecTrack (démo LEGO Star Wars)

Base en ligne : non requise (données locales, mono-appareil)

Le PRD vise une app Expo. Le prototype se construit en application web lançable par `npm run dev` : les stacks mobiles sont hors périmètre du prototype, le portage figure dans « À trancher ». Les règles métier du PRD restent identiques.

## Stack retenue

| Brique | Choix | Pourquoi |
|--------|-------|----------|
| Build et serveur de dev | Vite + TypeScript | un seul process, `npm run dev`, import JSON natif |
| Interface | React 18 + react-router-dom | routes simples : liste, fiche, carte, réglages |
| Base | sql.js (SQLite compilé en WASM) dans le navigateur | garde le SQL, les transactions et `PRAGMA user_version` du PRD, sans serveur |
| Persistance | octets de la base rangés dans IndexedDB (une clé `collecttrack.db`) | survit au rechargement, reste sur l'appareil |
| Liste virtualisée | @tanstack/react-virtual | 1 089 lignes fluides, dépendance légère |
| Images | `<img loading="lazy">` sur l'URL d'origine | aucune copie locale, base sous 50 Mo |
| IA | `proposerCarte()` simulée en local | aucune clé d'API, remplaçable plus tard |
| Communauté | téléchargement d'un Blob + `<input type="file">` | échange de fichier à la main, sans serveur |

Scripts déclarés dans `package.json` (à la racine du projet) : `dev` (`vite`), `build` (`vite build`), `preview` (`vite preview`). Manifeste : `dev_cmd = npm run dev`. Aucun outillage de test ni de qualité.

## Structure des dossiers

```
package.json, vite.config.ts, index.html, tsconfig.json
output/lego_star_wars.json      source embarquée (déjà présente, 1,7 Mo)
src/
  main.tsx, App.tsx             routes
  db/
    ouvrir.ts                   charge sql.js, lit IndexedDB, applique les migrations
    migrations.ts               tableau ordonné, indexé par user_version
    ecrire.ts                   ecrire(fn) : transaction + sauvegarde + message de panne
    objets.ts, statuts.ts, prives.ts   requêtes préparées
  metier/
    importer.ts                 import idempotent du JSON
    etatChamp.ts                source | a_verifier | ia
    cote.ts                     centimes, ancienneté, bornes
    exporter.ts                 liste blanche, import communauté
    proposerCarte.ts            IA simulée
    url.ts                      estHttps()
  ecrans/
    Onboarding.tsx, Liste.tsx, Fiche.tsx, CarteManuelle.tsx, Reglages.tsx
  composants/
    BadgeAVerifier.tsx, BoutonStatut.tsx, ChampSource.tsx
```

## Modèle de données (schéma v1)

- `objets` : `id` TEXT PK (`categorie:numero_set`), `categorie`, `numero_set`, `nom` NOT NULL, `annee`, `nb_pieces`, `nb_minifigs`, `gamme`, `ere`, `prix_lancement_centimes`, `retire`, `image_url`, `occasion_min_centimes`, `occasion_max_centimes`, `occasion_date`, `occasion_source`, `sources` (JSON), `a_verifier` (JSON), `liens_annonces` (JSON), `manuel` (0/1), `recherche` (nom + numéro, minuscules, sans accents). Index sur `recherche` et sur `(categorie, numero_set)` UNIQUE.
- `statuts` : `objet_id` PK, `statut` CHECK IN (`manquant`, `possede`, `wishlist`). Absence de ligne = `manquant`.
- `champs_prives` : `objet_id` PK, `lieu`, `vendeur`, `prix_paye_centimes`, `contexte`, `commentaires` (CHECK longueur ≤ 2 000 chacun).
- Contraintes CHECK pour les bornes du PRD : min ≤ max, prix ≥ 0, pièces ≥ 1. La borne d'année dépend de la date du jour : `cote.ts` la vérifie avant écriture.
- Montants en centimes entiers (`Math.round(eur * 100)`), dates en texte `AAAA-MM-JJ`. Le marqueur « ancienne » se calcule à la lecture (> 365 jours), jamais stocké.

## Flux principaux

1. **Ouverture.** `ouvrir.ts` charge le WASM, lit les octets depuis IndexedDB (ou crée une base vide), lit `user_version`. Version supérieure à celle de l'app : écran bloquant avec message. Version inférieure : migrations appliquées dans l'ordre.
2. **Import (O2).** Au premier lancement, ou sur demande depuis les Réglages, `importer.ts` parcourt `objets` dans une seule transaction : `INSERT … ON CONFLICT(id) DO UPDATE` sur les colonnes du catalogue. `statuts` et `champs_prives` ne sont jamais touchés, donc le statut du fichier est ignoré pour un objet existant. Cible : moins de 5 s.
3. **Liste et statut (O3).** La liste interroge `objets` LEFT JOIN `statuts`, filtre par `recherche LIKE ?`. Une touche sur `BoutonStatut` ouvre le choix, une seconde l'enregistre via `ecrire()`.
4. **Fiche (O4).** Chaque champ s'affiche par `ChampSource`, qui appelle `etatChamp()`. Champ sans source, cité dans `a_verifier`, absent ou proposé par l'IA : badge « à vérifier » avec texte et libellé `aria-label`, jamais la couleur seule. Les liens d'annonces s'ouvrent dans un nouvel onglet après `estHttps()`.
5. **Carte manuelle.** `proposerCarte(saisie)` renvoie des champs et un ou plusieurs motifs pris dans les cinq autorisés (repli : « trop peu de sources »). L'objet est créé avec `manuel = 1` et chaque champ proposé reste marqué `ia` jusqu'à ce que vous saisissiez une source.
6. **Export communauté (O5).** `exporter.ts` construit `{version, categorie, objets: [{numero_set, statut}]}` champ par champ (liste blanche), exclut les cartes manuelles sans source, télécharge `collecttrack-AAAAMMJJ.json`. Import : chaque objet `possede` chez l'autre et absent de vos `possede` passe en `wishlist`.
7. **Écriture et panne.** `ecrire(fn)` ouvre `BEGIN`, exécute, `COMMIT`, puis sauvegarde les octets dans IndexedDB. Toute erreur (SQL ou `QuotaExceededError`) déclenche `ROLLBACK` et restaure l'état précédent, puis affiche « Espace insuffisant : libérez de la place puis réessayez ».
8. **Réglages.** Nombre d'objets (`COUNT(*)`), taille de la base (`page_count × page_size`), bouton de réimport.

## Décisions actées

- Web plutôt qu'Expo pour le prototype : lançable en un clic par Maestro, logique métier portable telle quelle.
- sql.js plutôt qu'IndexedDB seul : le PRD parle SQL, transactions et `user_version`, sql.js les fournit sans adaptation.
- Pas de backend : données privées sur l'appareil, aucun compte, aucune synchronisation (une instance par navigateur).
- SQL écrit à la main dans `src/db/`, sans ORM : trois tables, une dépendance de moins.
- Champs libres dans une table séparée : l'export ne peut pas les atteindre par accident.
- `etatChamp()` comme passage obligé de l'affichage : O4 se vérifie à un seul endroit.
- Pas de store global : les écrans relisent la base après `ecrire()` via un compteur de version dans un contexte React.
- Catégories hors LEGO : liste codée en dur, affichée grisée « base non disponible ».
- Recherche par `LIKE` sur colonne normalisée : suffisant sous 7 500 lignes, FTS5 seulement si on mesure plus de 1 s.
- Accessibilité : boutons natifs HTML de 44 px minimum, tailles en `rem` pour suivre le réglage du navigateur, contraste ≥ 4,5:1.

## À trancher

- **Portage mobile (Expo).** Rester en web : plus simple, testable tout de suite, mais pas d'app installable ni de stockage natif. Porter vers Expo + expo-sqlite : conforme au PRD d'origine, mais demande un environnement mobile que Maestro ne lance pas. Recommandation : rester en web pour la démo ; `src/metier/` et le SQL se reprennent tels quels au portage, seuls `src/db/ouvrir.ts`, `ecrire.ts` et les écrans changent.
- **Vraie IA pour la carte manuelle.** Simulation locale : gratuite, déterministe, mais propositions pauvres. Appel à Claude : propositions réelles, mais exige un relais serveur pour garder la clé hors du dépôt. Recommandation : simulation tant que la démo n'a pas besoin de cas réels.
- **Synchronisation entre appareils ou comptes.** Absente du PRD. Si elle devient un besoin, il faudra une base en ligne (Supabase par exemple) : plus riche, mais les champs privés devront alors rester hors des tables partagées.
