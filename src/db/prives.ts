import type { Database } from 'sql.js';

// Lus et écrits par la fiche de l'objet uniquement, jamais exportés.
export type ChampsPrives = {
  lieu: string | null;
  vendeur: string | null;
  prix_paye_centimes: number | null;
  contexte: string | null;
  commentaires: string | null;
};

export function lireChampsPrives(db: Database, objetId: string): ChampsPrives {
  const requete = db.prepare('SELECT lieu, vendeur, prix_paye_centimes, contexte, commentaires FROM champs_prives WHERE objet_id = $id');
  try {
    requete.bind({ $id: objetId });
    if (!requete.step()) return { lieu: null, vendeur: null, prix_paye_centimes: null, contexte: null, commentaires: null };
    return requete.getAsObject() as unknown as ChampsPrives;
  } finally {
    requete.free();
  }
}

// À appeler dans ecrire(). Une correction remplace l'ancienne valeur.
export function enregistrerChampsPrives(db: Database, objetId: string, c: ChampsPrives): void {
  db.run(
    `INSERT INTO champs_prives (objet_id, lieu, vendeur, prix_paye_centimes, contexte, commentaires)
     VALUES ($id, $lieu, $vendeur, $prix, $contexte, $commentaires)
     ON CONFLICT (objet_id) DO UPDATE SET lieu = excluded.lieu, vendeur = excluded.vendeur,
       prix_paye_centimes = excluded.prix_paye_centimes, contexte = excluded.contexte, commentaires = excluded.commentaires`,
    { $id: objetId, $lieu: c.lieu, $vendeur: c.vendeur, $prix: c.prix_paye_centimes, $contexte: c.contexte, $commentaires: c.commentaires },
  );
}
