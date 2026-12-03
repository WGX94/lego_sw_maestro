# Consulter fiche, cote et annonces

Status: Approved
Epic: Parcourir sa collection et la tenir à jour

En tant que collectionneur,
Je veux ouvrir la fiche d'un set avec ses specs, sa photo, sa cote datée et des liens d'annonces,
Afin de savoir ce que vaut le set et d'où vient chaque donnée.

## Critères d'acceptation

1. Étant donné un set de la liste, quand je le touche, alors sa fiche affiche specs, photo, histoire et documentation (liens des sources).
2. Étant donné une photo, quand la fiche s'affiche, alors sa source et sa licence s'affichent avec elle.
3. Étant donné un objet sans entrée `sources.nb_pieces`, quand j'ouvre la fiche, alors « Pièces » porte le badge texte « à vérifier ».
4. Étant donné un champ cité dans `a_verifier`, quand j'ouvre la fiche, alors il porte le même badge.
5. Étant donné une cote datée de 366 jours, quand j'ouvre la fiche, alors elle porte « ancienne » ; à 365 jours, non.
6. Étant donné une fourchette occasion absente du fichier, quand j'ouvre la fiche, alors la cote affiche « à vérifier », jamais une valeur inventée.
7. Étant donné `prix_lancement_eur`, quand la fiche l'affiche, alors le montant est converti en centimes entiers (arrondi au centime) puis affiché en euros.
8. Étant donné le set 10018, quand je touche « eBay », alors le navigateur ouvre `https://www.ebay.fr/sch/i.html?_nkw=lego+10018` ; Leboncoin, Vinted et BrickLink ouvrent leur lien de `liens_annonces`.
9. Étant donné un objet sans année, sans pièces ou sans image, quand j'ouvre la fiche, alors elle s'affiche quand même, champs vides en « à vérifier ».

## Contexte embarqué

- Règle de sourcing : champ sans entrée dans `sources`, ou cité dans `a_verifier` : badge « à vérifier » (texte lisible, pas la couleur seule). Zéro champ affiché sans source ni badge.
- Dates métier en jours civils `AAAA-MM-JJ` ; l'ancienneté compare des jours civils, seuil strict à plus de 365 jours.
- Pas de scraping : seuls les `liens_annonces` sont ouverts, en `https` uniquement.
- Champs facultatifs du template : `nb_minifigs`, `gamme`, `ere`, `prix_lancement_eur`, `retire`.
- Accessibilité : cibles ≥ 44 pt, libellés VoiceOver et TalkBack sur boutons et badges.
- Dépend de story-01 (base et liste). Fichiers impactés : écran fiche sous `app/`, composant badge, module cote.
