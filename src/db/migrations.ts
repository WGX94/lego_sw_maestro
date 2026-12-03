// Une entrée par version : migrations[0] amène la base en v1. Ne jamais modifier une entrée livrée.
export const migrations: string[] = [
  `CREATE TABLE objets (
    id TEXT PRIMARY KEY,
    categorie TEXT NOT NULL,
    numero_set TEXT NOT NULL,
    nom TEXT NOT NULL,
    annee INTEGER,
    nb_pieces INTEGER CHECK (nb_pieces IS NULL OR nb_pieces >= 1),
    nb_minifigs INTEGER,
    gamme TEXT,
    ere TEXT,
    prix_lancement_centimes INTEGER CHECK (prix_lancement_centimes IS NULL OR prix_lancement_centimes >= 0),
    retire INTEGER,
    image_url TEXT,
    occasion_min_centimes INTEGER CHECK (occasion_min_centimes IS NULL OR occasion_min_centimes >= 0),
    occasion_max_centimes INTEGER CHECK (occasion_max_centimes IS NULL OR occasion_max_centimes >= 0),
    occasion_date TEXT,
    occasion_source TEXT,
    sources TEXT NOT NULL DEFAULT '{}',
    a_verifier TEXT NOT NULL DEFAULT '[]',
    liens_annonces TEXT NOT NULL DEFAULT '{}',
    manuel INTEGER NOT NULL DEFAULT 0,
    recherche TEXT NOT NULL,
    cree_le TEXT NOT NULL,
    modifie_le TEXT NOT NULL,
    CHECK (occasion_min_centimes IS NULL OR occasion_max_centimes IS NULL OR occasion_min_centimes <= occasion_max_centimes)
  );
  CREATE UNIQUE INDEX objets_categorie_numero ON objets (categorie, numero_set);
  CREATE INDEX objets_recherche ON objets (recherche);
  CREATE TABLE statuts (
    objet_id TEXT PRIMARY KEY REFERENCES objets (id),
    statut TEXT NOT NULL CHECK (statut IN ('manquant', 'possede', 'wishlist'))
  );
  CREATE TABLE champs_prives (
    objet_id TEXT PRIMARY KEY REFERENCES objets (id),
    lieu TEXT CHECK (lieu IS NULL OR length(lieu) <= 2000),
    vendeur TEXT CHECK (vendeur IS NULL OR length(vendeur) <= 2000),
    prix_paye_centimes INTEGER CHECK (prix_paye_centimes IS NULL OR prix_paye_centimes >= 0),
    contexte TEXT CHECK (contexte IS NULL OR length(contexte) <= 2000),
    commentaires TEXT CHECK (commentaires IS NULL OR length(commentaires) <= 2000)
  );`,
];

export const VERSION_APP = migrations.length;
