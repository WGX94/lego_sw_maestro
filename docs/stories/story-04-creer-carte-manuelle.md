# Créer une carte manuelle

Status: Approved
Epic: Parcourir sa collection et la tenir à jour

En tant que collectionneur,
Je veux créer la fiche d'un set absent de la base, avec des champs proposés par l'IA,
Afin de suivre aussi mes objets introuvables et comprendre pourquoi ils n'étaient pas identifiés.

## Critères d'acceptation

1. Étant donné la liste, quand je touche « Nouvelle carte » et saisis un numéro valide et un nom, alors l'objet est créé avec `manuel = vrai` et apparaît dans la liste.
2. Étant donné un numéro `AB CD`, quand je valide, alors rien n'est créé et le message « Numéro de set invalide : 2 à 12 lettres ou chiffres » s'affiche.
3. Étant donné la saisie « 7140 prototype », quand l'IA répond, alors elle indique « prototype » et « clé déjà existante : ouvrir la fiche 7140 ».
4. Étant donné une clé qui existe déjà, quand je valide, alors la création est refusée et l'app propose d'ouvrir l'objet existant.
5. Étant donné une proposition de l'IA, quand elle s'affiche, alors chaque champ porte « proposé par l'IA, à vérifier » jusqu'à ce que je le remplace par une source de mon choix.
6. Étant donné une explication, quand elle s'affiche, alors ses motifs sont pris parmi : nom propre à un pays, édition limitée ou exclusive, prototype, erreur de référence, trop peu de sources ; à défaut : « trop peu de sources ».
7. Étant donné une année 1899 ou des pièces à 0, quand je valide, alors la saisie est refusée ; année 1900 et pièces 1 sont acceptées, l'année courante + 1 aussi.
8. Étant donné une carte manuelle, quand je la supprime et confirme, alors elle disparaît avec ses champs libres ; sans confirmation, rien ne change.

## Contexte embarqué

- L'IA est simulée derrière une fonction unique `proposerCarte()`, remplaçable plus tard. Aucune clé d'API dans le dépôt.
- Si une base importée contient plus tard la clé d'une carte manuelle : la base l'emporte sur les champs sourcés, statut et champs libres sont conservés, `manuel` passe à faux.
- Dépend de story-01 et story-03. Fichiers impactés : écran de création sous `app/`, module `proposerCarte`, module base de données.
