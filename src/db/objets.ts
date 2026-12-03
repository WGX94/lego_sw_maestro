import type { Database } from 'sql.js';

export type Source = { source: string; url?: string; date?: string };

export type LigneCatalogue = {
  id: string;
  categorie: string;
  numero_set: string;
  nom: string;
  annee: number | null;
  nb_pieces: number | null;
  nb_minifigs: number | null;
  gamme: string | null;
  ere: string | null;
  prix_lancement_centimes: number | null;
  retire: number | null;
  image_url: string | null;
  sources: Record<string, Source>;
  a_verifier: string[];
  liens_annonces: Record<string, string>;
  recherche: string;
};

export type ObjetListe = {
  id: string;
  numero_set: string;
  nom: string;
  annee: number | null;
  statut: string;
  sources: Record<string, Source>;
  a_verifier: string[];
};

// Réimport : met à jour le catalogue seulement. statuts et champs_prives ne sont pas touchés,
// les cartes manuelles non plus, et rien n'est supprimé.
const UPSERT = `
  INSERT INTO objets (id, categorie, numero_set, nom, annee, nb_pieces, nb_minifigs, gamme, ere,
                      prix_lancement_centimes, retire, image_url, sources, a_verifier,
                      liens_annonces, recherche, cree_le, modifie_le)
  VALUES ($id, $categorie, $numero_set, $nom, $annee, $nb_pieces, $nb_minifigs, $gamme, $ere,
          $prix_lancement_centimes, $retire, $image_url, $sources, $a_verifier,
          $liens_annonces, $recherche, $maintenant, $maintenant)
  ON CONFLICT (id) DO UPDATE SET
    nom = excluded.nom, annee = excluded.annee, nb_pieces = excluded.nb_pieces,
    nb_minifigs = excluded.nb_minifigs, gamme = excluded.gamme, ere = excluded.ere,
    prix_lancement_centimes = excluded.prix_lancement_centimes, retire = excluded.retire,
    liens_annonces = excluded.liens_annonces,
    image_url = excluded.image_url, sources = excluded.sources, a_verifier = excluded.a_verifier,
    recherche = excluded.recherche, modifie_le = excluded.modifie_le
  WHERE objets.manuel = 0`;

export function enregistrerCatalogue(db: Database, lignes: LigneCatalogue[]): void {
  const maintenant = new Date().toISOString();
  const requete = db.prepare(UPSERT);
  try {
    for (const l of lignes) {
      requete.run({
        $id: l.id,
        $categorie: l.categorie,
        $numero_set: l.numero_set,
        $nom: l.nom,
        $annee: l.annee,
        $nb_pieces: l.nb_pieces,
        $nb_minifigs: l.nb_minifigs,
        $gamme: l.gamme,
        $ere: l.ere,
        $prix_lancement_centimes: l.prix_lancement_centimes,
        $retire: l.retire,
        $image_url: l.image_url,
        $sources: JSON.stringify(l.sources),
        $a_verifier: JSON.stringify(l.a_verifier),
        $liens_annonces: JSON.stringify(l.liens_annonces),
        $recherche: l.recherche,
        $maintenant: maintenant,
      });
    }
  } finally {
    requete.free();
  }
}

export function compterObjets(db: Database): number {
  return Number(db.exec('SELECT COUNT(*) FROM objets')[0].values[0][0]);
}

// `motif` est déjà normalisé (minuscules, sans accents).
export function listerObjets(db: Database, motif: string): ObjetListe[] {
  const echappe = motif.replace(/[\\%_]/g, (c) => '\\' + c);
  const requete = db.prepare(`
    SELECT o.id, o.numero_set, o.nom, o.annee, COALESCE(s.statut, 'manquant') AS statut, o.sources, o.a_verifier
    FROM objets o LEFT JOIN statuts s ON s.objet_id = o.id
    WHERE o.recherche LIKE $motif ESCAPE '\\'
    ORDER BY o.numero_set`);
  const objets: ObjetListe[] = [];
  try {
    requete.bind({ $motif: `%${echappe}%` });
    while (requete.step()) {
      const r = requete.getAsObject();
      objets.push({
        id: String(r.id),
        numero_set: String(r.numero_set),
        nom: String(r.nom),
        annee: r.annee === null ? null : Number(r.annee),
        statut: String(r.statut),
        sources: JSON.parse(String(r.sources)),
        a_verifier: JSON.parse(String(r.a_verifier)),
      });
    }
  } finally {
    requete.free();
  }
  return objets;
}

export type ObjetFiche = Omit<LigneCatalogue, 'recherche'> & {
  occasion_min_centimes: number | null;
  occasion_max_centimes: number | null;
  occasion_date: string | null;
  occasion_source: string | null;
  statut: string;
};

const nombreOuNull = (v: unknown) => (v === null ? null : Number(v));
const texteOuNull = (v: unknown) => (v === null ? null : String(v));

export function lireObjet(db: Database, id: string): ObjetFiche | null {
  const requete = db.prepare(`
    SELECT o.*, COALESCE(s.statut, 'manquant') AS statut
    FROM objets o LEFT JOIN statuts s ON s.objet_id = o.id WHERE o.id = $id`);
  try {
    requete.bind({ $id: id });
    if (!requete.step()) return null;
    const r = requete.getAsObject();
    return {
      id: String(r.id),
      categorie: String(r.categorie),
      numero_set: String(r.numero_set),
      nom: String(r.nom),
      annee: nombreOuNull(r.annee),
      nb_pieces: nombreOuNull(r.nb_pieces),
      nb_minifigs: nombreOuNull(r.nb_minifigs),
      gamme: texteOuNull(r.gamme),
      ere: texteOuNull(r.ere),
      prix_lancement_centimes: nombreOuNull(r.prix_lancement_centimes),
      retire: nombreOuNull(r.retire),
      image_url: texteOuNull(r.image_url),
      occasion_min_centimes: nombreOuNull(r.occasion_min_centimes),
      occasion_max_centimes: nombreOuNull(r.occasion_max_centimes),
      occasion_date: texteOuNull(r.occasion_date),
      occasion_source: texteOuNull(r.occasion_source),
      sources: JSON.parse(String(r.sources)),
      a_verifier: JSON.parse(String(r.a_verifier)),
      liens_annonces: JSON.parse(String(r.liens_annonces)),
      statut: String(r.statut),
    };
  } finally {
    requete.free();
  }
}
