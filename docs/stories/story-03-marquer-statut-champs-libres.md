# Marquer statut et champs libres

Status: Approved
Epic: Parcourir sa collection et la tenir à jour

En tant que collectionneur,
Je veux marquer un set possédé, manquant ou wishlist et noter où et combien je l'ai payé,
Afin de savoir ce que j'ai et de garder le contexte de chaque trouvaille.

## Critères d'acceptation

1. Étant donné un objet `manquant` dans la liste, quand je touche « Possédé », alors le statut change en une touche et reste après relance de l'app.
2. Étant donné un objet, quand je choisis « Wishlist » depuis la liste ou la fiche, alors il passe en `wishlist` ; un objet n'a jamais qu'un statut.
3. Étant donné le statut déjà actif, quand je le touche à nouveau, alors rien ne change.
4. Étant donné un objet sans action de ma part, quand j'ouvre la liste, alors il est `manquant`.
5. Étant donné la fiche, quand je saisis lieu de trouvaille, vendeur, prix payé, contexte et commentaires, alors les valeurs sont enregistrées et réaffichées après relance.
6. Étant donné un commentaire de 2 000 caractères, quand je valide, alors il est accepté ; à 2 001, il est refusé avec un message.
7. Étant donné un prix payé de 12,50 €, quand je valide, alors 1250 est stocké ; 0 est accepté, une valeur négative refusée.
8. Étant donné un objet avec prix payé, quand je repasse en `manquant`, alors les champs libres sont conservés.
9. Étant donné un statut, quand il s'affiche, alors il porte un libellé texte, pas seulement une couleur.

## Contexte embarqué

- Les champs libres sont stockés par objet, sur l'appareil, et ne sont jamais exportés.
- Une correction remplace l'ancienne valeur, sans historique.
- Les objets de la base ne se suppriment pas.
- Dépend de story-01 et story-02. Fichiers impactés : liste et fiche sous `app/`, module base de données (colonne statut, table champs libres).
