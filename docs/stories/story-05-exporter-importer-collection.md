# Exporter et importer une collection

Status: Approved
Epic: Parcourir sa collection et la tenir à jour

En tant que collectionneur,
Je veux publier ma collection sans donnée privée et partir de celle d'un autre,
Afin de partager mes sets et de compléter ma wishlist avec ceux d'un ami.

## Critères d'acceptation

1. Étant donné ma collection, quand j'exporte, alors un fichier `collecttrack-AAAAMMJJ.json` est produit avec `version`, `categorie` et, pour chaque objet, `numero_set` et `statut`.
2. Étant donné un objet avec un prix payé saisi, quand j'exporte, alors le fichier ne contient aucune clé de champs libres : seules `version`, `categorie`, `numero_set`, `statut` apparaissent.
3. Étant donné une carte manuelle sans source, quand j'exporte, alors elle est absente du fichier.
4. Étant donné le fichier d'un autre où il possède le set 7140 que je n'ai pas en `possede`, quand je l'importe, alors 7140 passe en `wishlist`.
5. Étant donné un objet que je possède déjà, quand j'importe un fichier qui le liste, alors il n'est pas rétrogradé ; un objet déjà en `wishlist` reste tel quel.
6. Étant donné le même fichier importé deux fois, quand je lance le second import, alors rien n'est ajouté.
7. Étant donné un JSON invalide, une version inconnue ou un fichier de plus de 5 Mo, quand j'importe, alors le refus est complet et rien n'est écrit.

## Contexte embarqué

- Pas de serveur ni de compte : le fichier JSON s'échange à la main (partage de fichier du système).
- L'export est construit par liste blanche de champs, pas par exclusion.
- Dépend de story-01 et story-03. Fichiers impactés : écran partage sous `app/`, module export et import.
