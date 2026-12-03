import type { Database } from 'sql.js';

export type Statut = 'manquant' | 'possede' | 'wishlist';

// À appeler dans ecrire(). Ne touche jamais champs_prives.
export function enregistrerStatut(db: Database, objetId: string, statut: Statut): void {
  db.run(
    `INSERT INTO statuts (objet_id, statut) VALUES ($id, $statut)
     ON CONFLICT (objet_id) DO UPDATE SET statut = excluded.statut`,
    { $id: objetId, $statut: statut },
  );
}
