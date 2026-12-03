# Parcours C · Maestro (équipe d'agents) : brief de départ

Maestro part d'une idée, la fait cadrer par des agents, produit une **spec que vous validez**, puis code et teste. Votre rôle : donner un brief précis, puis **relire la spec avant d'autoriser le code**.

## Mise en route
1. Créez un dossier `maestro/` dans votre dépôt Git et ouvrez-le comme projet dans Maestro.
2. Copiez-y `templates/`, `data/` et la base `output/lego_star_wars.json` produite par le script.
3. Choisissez l'agent (Claude Code ou Codex) et collez le brief ci-dessous.

## Brief à coller

```
Projet : CollecTrack, application mobile Expo (React Native, TypeScript, expo-router) de gestion de collections enrichie par l'IA.
Collection de démonstration : LEGO Star Wars. Le modèle de données doit rester générique (une catégorie = un template JSON, voir templates/).

Données : output/lego_star_wars.json, produit par build_collection.py. Chaque objet porte ses champs, ses sources {source, url, date} par champ, et la liste a_verifier.

Fonctions obligatoires (8) :
1. Onboarding : choisir une ou plusieurs catégories (Synthétiseurs, Calculatrices, Consoles de jeux, Ordinateurs imposées ; LEGO Star Wars ajoutée).
2. Collecte auto : importer la base JSON générée par le script Python.
3. Fiche objet : une page qui compile specs, photos (avec source/licence), documentation, histoire, cote.
4. Statut : possédé / manquant / wishlist.
5. Cote & annonces : prix de lancement et fourchette occasion datés et sourcés ; liens de recherche eBay, Leboncoin, Vinted, BrickLink.
6. Carte manuelle : créer un objet introuvable ; l'IA propose des champs sourcés et explique pourquoi l'objet n'avait pas été identifié (nom propre à un pays, édition limitée/exclusive, prototype, erreur de référence, trop peu de sources).
7. Champs libres : lieu de trouvaille, vendeur, prix payé, contexte, commentaires.
8. Communauté : publier sa collection (sans données privées) et partir de celle d'un autre.

Règles : aucune information sans source affichée ; sinon badge "à vérifier". Pas de scraping : liens de recherche simples. Stockage local expo-sqlite.

Attendu de ta part, dans cet ordre :
a) poser tes questions de cadrage,
b) rédiger une spec (écrans, modèle de données, critères d'acceptation par fonction) et ATTENDRE ma validation,
c) écrire les tests (Jest + React Native Testing Library) avant le code,
d) coder jusqu'à ce que les tests passent, puis me donner la commande pour lancer l'app.
```

## Pendant le parcours
- Lisez la spec ligne par ligne : vérifiez que les 8 fonctions ont chacune des critères d'acceptation.
- Gardez la spec validée dans `maestro/SPEC.md` (livrable).
- Notez le nombre d'allers-retours, le temps, et la qualité des tests.
