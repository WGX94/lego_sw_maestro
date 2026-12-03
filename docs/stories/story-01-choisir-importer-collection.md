# Choisir et importer sa collection

Status: Approved
Epic: Parcourir sa collection et la tenir à jour

En tant que collectionneur,
Je veux choisir LEGO Star Wars au premier lancement, voir mes sets importés, les lister et les rechercher,
Afin de retrouver un set en moins de trois écrans et soixante secondes.

## Critères d'acceptation

1. Étant donné un premier lancement, quand j'ouvre l'app, alors l'onboarding affiche LEGO Star Wars cochable et les quatre autres catégories grisées « base non disponible ».
2. Étant donné une base vide, quand je valide LEGO Star Wars, alors 1 089 objets existent en base, tous `manquant`, en moins de 5 s, en une seule transaction.
3. Étant donné la base déjà importée, quand je réimporte le même fichier, alors le nombre d'objets reste 1 089 et un objet passé en `possede` le reste.
4. Étant donné un objet sans `nom` dans le fichier, quand l'import se termine, alors il est ignoré et le compte rendu dit « 1 objets ignorés ».
5. Étant donné la liste, quand je tape « x-wing » ou « 7140 », alors les sets correspondants s'affichent en moins d'une seconde.
6. Étant donné la liste de 1 089 sets, quand je défile, alors elle reste fluide (liste virtualisée).
7. Étant donné un disque plein, quand l'import échoue, alors rien n'est écrit et le message dit « Espace insuffisant : libérez de la place puis réessayez ».
8. Étant donné une relance de l'app, quand je rouvre la liste, alors les données sont toujours là.

## Contexte embarqué

- Application Expo (React Native, TypeScript, expo-router), stockage expo-sqlite. Schéma v1 dans `PRAGMA user_version` ; version supérieure à celle de l'app : ouverture bloquée avec un message.
- Entrée unique : `output/lego_star_wars.json` (clés `template`, `genere_le`, `objets`), embarqué dans l'app. Clé primaire `id` = `categorie:numero_set`.
- Normalisation de `numero_set` : sans espaces, majuscules, suffixe `-1` retiré, format `^[A-Z0-9]{2,12}$`. Unicité sur (`categorie`, `numero_set`).
- Réimport d'un fichier plus récent : met à jour `nom`, `annee`, `nb_pieces`, `image_url`, `sources`, `a_verifier` ; jamais `statut`, champs libres ni cartes manuelles ; ne supprime rien.
- Montants stockés en centimes entiers ; horodatages techniques en UTC ISO 8601.
- Aucun test automatisé : chaque critère se vérifie à la main.
- Fichiers impactés : initialisation du projet Expo, `app/`, module base de données, module import.
