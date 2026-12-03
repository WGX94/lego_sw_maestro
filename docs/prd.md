# PRD : CollecTrack (démo LEGO Star Wars)

Application mobile Expo (React Native, TypeScript, expo-router) pour suivre une collection, enrichie par l'IA. Stockage local expo-sqlite. Régime prototype rapide : aucun test automatisé, aucun outillage qualité ; chaque critère se vérifie à la main dans l'app.

## 1. Objectifs mesurables

| # | Objectif | Cible |
|---|----------|-------|
| O1 | Du premier lancement à la première fiche affichée | ≤ 3 écrans, ≤ 60 s |
| O2 | Import des 1 089 objets de `output/lego_star_wars.json` | ≤ 5 s, 0 doublon |
| O3 | Passer un objet en « possédé » depuis la liste | ≤ 2 touches |
| O4 | Champs affichés sans source ni badge « à vérifier » | 0 |
| O5 | Données privées présentes dans un export communauté | 0 |

Décisions par défaut (le brief ne les donne pas) : les 4 catégories imposées autres que LEGO n'ont ni template ni base dans le dépôt, donc l'onboarding les affiche grisées (« base non disponible »). L'IA de la carte manuelle est simulée derrière une fonction unique `proposerCarte()`, remplaçable plus tard. La communauté passe par un fichier JSON échangé à la main, sans serveur.

## 2. Exigences par domaine

### Données et import
- Entrée unique : `output/lego_star_wars.json`, embarqué dans l'app. Clés racine, dans l'ordre du fichier : `template`, `genere_le`, `objets`.
- Colonnes d'un objet, telles que le fichier les porte :

| Champ | Format | Règle |
|-------|--------|-------|
| `id` | texte `categorie:numero_set` | clé primaire |
| `categorie` | texte | = `template.categorie` |
| `numero_set` | texte | identifiant naturel (voir §3) |
| `nom` | texte | obligatoire |
| `annee` | entier | facultatif |
| `nb_pieces` | entier | facultatif |
| `image_url` | URL https | facultatif |
| `statut` | `manquant` / `possede` / `wishlist` | valeur du fichier ignorée si l'objet existe déjà |
| `champs_libres` | objet | `{}` dans le fichier |
| `liens_annonces` | `ebay`, `leboncoin`, `vinted`, `bricklink` | URL de recherche prêtes |
| `sources` | par champ : `{source, url, date}` | date `AAAA-MM-JJ` |
| `a_verifier` | liste de noms de champs | `[]` si rien |

- Les champs du template absents de l'objet (`nb_minifigs`, `gamme`, `ere`, `prix_lancement_eur`, `retire`) sont facultatifs : absent = affiché « à vérifier ».
- Règle de sourcing : un champ sans entrée dans `sources`, ou cité dans `a_verifier`, porte le badge « à vérifier ». Pas de scraping : seuls les `liens_annonces` sont ouverts.

### Fiche et cote
- La fiche compile specs, photo (source et licence affichées avec elle), documentation et histoire (liens des sources), cote.
- Cote : prix de lancement (centimes entiers, converti depuis `prix_lancement_eur` par arrondi au centime) et fourchette occasion (min, max, date, source). Fourchette absente du fichier : « à vérifier », jamais une valeur inventée.
- Seuil d'ancienneté : une cote datée de plus de 365 jours est marquée « ancienne » ; exactement 365 jours = pas ancienne.
- Bornes (création comme correction) : fourchette min ≤ max (égalité acceptée), prix ≥ 0 (0 accepté), année de 1900 à l'année courante + 1 inclus, pièces ≥ 1.

### Statut et champs libres
- Un objet a un seul statut. Sans action, il est `manquant`.
- Champs libres : lieu de trouvaille, vendeur, prix payé (centimes entiers), contexte, commentaires (≤ 2 000 caractères chacun, 2 000 accepté). Stockés par objet, jamais exportés.

### IA et carte manuelle
- Une carte manuelle crée un objet absent de la base (`manuel = vrai`). L'IA propose des champs ; l'IA n'étant pas une source, chaque proposition porte « proposé par l'IA, à vérifier » tant que l'utilisateur ne la remplace pas par une source de son choix.
- L'IA explique pourquoi l'objet n'était pas identifié, avec un ou plusieurs motifs parmi : nom propre à un pays, édition limitée ou exclusive, prototype, erreur de référence, trop peu de sources. Aucun autre motif : à défaut, « trop peu de sources ».

### Communauté
- Export : fichier `collecttrack-AAAAMMJJ.json` contenant `version`, `categorie`, et pour chaque objet `numero_set` et `statut`. Aucun champ libre, aucune carte manuelle sans source.
- Import : « partir de la collection d'un autre » ajoute en `wishlist` les objets que l'autre possède et que vous n'avez pas en `possede`.

## 3. Règles métier et cas limites (décisions)

**Identifiant naturel `numero_set`.** Normalisation avant toute comparaison : retrait des espaces, majuscules, suppression d'un suffixe `-1`. Format accepté : `^[A-Z0-9]{2,12}$`. Unicité sur (`categorie`, `numero_set`). Format invalide : refus avec message « Numéro de set invalide : 2 à 12 lettres ou chiffres ».
Invariant : il n'existe jamais deux objets avec la même clé normalisée.

**Rejeu et doublon.**
- Réimporter le même fichier : sans effet (aucun doublon, aucune perte). Invariant : après N imports du même fichier, le nombre d'objets est identique.
- Réimport d'un fichier plus récent : met à jour `nom`, `annee`, `nb_pieces`, `image_url`, `sources`, `a_verifier` ; ne touche jamais `statut`, champs libres ni cartes manuelles ; ne supprime aucun objet absent du nouveau fichier.
- Choisir le statut déjà actif : sans effet. Réimporter un export communauté : sans effet.
- Créer une carte manuelle dont la clé existe déjà : refusé, l'app propose d'ouvrir l'objet existant.

**Passé et changement en cours de route.** Pas d'historique : une correction (cote, champ) est rétroactive et remplace l'ancienne valeur. Les sources gardent leur date d'origine.

**Réapparition.** Si une base importée contient plus tard la clé d'une carte manuelle, la base cède sur le statut et les champs libres (conservés), l'objet de la base l'emporte sur les champs sourcés, `manuel` passe à faux.

**Vie des objets liés.** Changer le statut vers `manquant` conserve les champs libres (prix payé compris). Supprimer une carte manuelle supprime ses champs libres, après confirmation. Les objets de la base ne se suppriment pas.

**Données partielles.** Un objet sans année, sans pièces ou sans image s'affiche quand même, les champs vides en « à vérifier ». Un objet sans `nom` est ignoré à l'import et compté dans le compte rendu (« 3 objets ignorés »).

**Temps.** Une seule convention : les dates métier (`sources.date`, date de cote) sont des jours civils `AAAA-MM-JJ` ; les horodatages techniques (`cree_le`, `modifie_le`) sont en UTC ISO 8601 ; l'affichage convertit dans le fuseau de l'appareil. Le calcul de l'ancienneté compare des jours civils, donc ni minuit ni changement d'heure ne le décalent.

**Argent.** Tout montant est stocké en centimes entiers (`INTEGER`) et affiché en euros. Aucun partage de montant : pas de résidu d'arrondi à répartir.

**Import communauté, acteurs exclus.** Un objet que vous possédez déjà n'est jamais rétrogradé ; un objet déjà en `wishlist` reste tel quel. Fichier de version inconnue, JSON invalide ou plus de 5 Mo : refus complet, rien n'est écrit.

## 4. Critères d'acceptation (exigences clés)

**Import idempotent**
- Étant donné une base vide, quand j'importe le fichier, alors 1 089 objets existent, tous en `manquant`.
- Étant donné la base déjà importée et un objet passé en `possede`, quand je réimporte le même fichier, alors le nombre d'objets reste 1 089 et l'objet reste `possede`.

**Sourcing**
- Étant donné un objet sans entrée `sources.nb_pieces`, quand j'ouvre sa fiche, alors « Pièces » porte le badge « à vérifier » (texte lisible, pas la couleur seule).

**Statut**
- Étant donné un objet `manquant`, quand je touche « Possédé » dans la liste, alors le statut change et reste après relance de l'app.

**Cote et annonces**
- Étant donné une cote datée de 366 jours, quand j'ouvre la fiche, alors elle porte « ancienne » ; à 365 jours, non.
- Étant donné le set 10018, quand je touche « eBay », alors le navigateur ouvre `https://www.ebay.fr/sch/i.html?_nkw=lego+10018`.

**Carte manuelle**
- Étant donné la saisie « 7140 prototype », quand l'IA répond, alors elle indique « prototype » et « clé déjà existante : ouvrir la fiche 7140 ».
- Étant donné un numéro `AB CD` hors format, quand je valide, alors rien n'est créé et le message de format s'affiche.

**Communauté**
- Étant donné un objet avec un prix payé saisi, quand j'exporte, alors le fichier ne contient aucune clé de champs libres. Invariant : l'export ne contient que `version`, `categorie`, `numero_set`, `statut`.
- Étant donné le même fichier d'export réimporté, quand je l'importe deux fois, alors le second import n'ajoute rien.

## 5. Epics

### Epic 1 : Parcourir sa collection et la tenir à jour (battement de cœur)
Le geste central : ouvrir l'app, choisir LEGO Star Wars, retrouver un set, voir sa fiche sourcée et le marquer possédé. Démontrable de bout en bout.
1. **Onboarding et import.** Je choisis ma catégorie et mes 1 089 sets arrivent dans la base locale.
2. **Liste et recherche.** Je retrouve un set par nom ou numéro en moins d'une seconde.
3. **Fiche objet sourcée.** Je vois specs, photo avec licence, histoire, et chaque donnée avec sa source ou son badge.
4. **Statut possédé / manquant / wishlist.** Je sais ce que j'ai, et ça tient après relance.
5. **Cote, annonces et champs libres.** Je vois le prix daté, je lance une recherche eBay, Leboncoin, Vinted ou BrickLink, et je note où et combien j'ai payé.

### Epic 2 : Objets introuvables et partage
Les gestes secondaires, qui attendent que le premier epic tourne.
1. **Carte manuelle.** Je crée un objet absent de la base avec une clé valide et unique.
2. **Propositions et explication IA.** L'IA suggère des champs à vérifier et dit pourquoi l'objet n'était pas identifié.
3. **Export et import de collection.** Je publie ma collection sans donnée privée et je pars de celle d'un autre.

Hors périmètre : serveur communauté, comptes, scraping, catégories sans template, historique des cotes, tests automatisés (le brief demandait Jest : écarté par le régime).

## 6. Exigences non fonctionnelles

- **Performance.** Liste de 1 089 objets virtualisée, recherche < 1 s ; import < 5 s, écrit en une seule transaction.
- **Volumes cibles.** 5 catégories × 1 500 objets = 7 500 objets, base < 50 Mo (photos non copiées : URL seulement).
- **Stockage.** Les Réglages affichent le nombre d'objets et la taille de la base. Panne d'écriture (disque plein, base indisponible) : la transaction est annulée en entier, le message dit « Espace insuffisant : libérez de la place puis réessayez », aucune donnée à moitié écrite.
- **Versionnage.** Version du schéma dans `PRAGMA user_version` (v1 au départ) ; une version supérieure à celle de l'app bloque l'ouverture avec un message, une version inférieure déclenche la migration au lancement.
- **Instances.** Une seule instance de l'app par appareil ; pas de synchronisation entre appareils.
- **Sécurité.** Aucune clé d'API dans le dépôt. Seules les URL `https` sont ouvertes ou chargées. Le fichier d'export est construit par liste blanche de champs, pas par exclusion.
- **Accessibilité.** Cibles tactiles ≥ 44 pt ; contraste texte/fond ≥ 4,5:1 ; tailles de police du système respectées ; chaque bouton et badge a un libellé lu par VoiceOver et TalkBack ; l'état « à vérifier » et les statuts ne reposent jamais sur la couleur seule.
- **Données privées.** Les champs libres restent sur l'appareil.
