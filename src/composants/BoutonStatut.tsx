import { useState } from 'react';
import { ecrire } from '../db/ecrire';
import { enregistrerStatut, type Statut } from '../db/statuts';

const CHOIX: [Statut, string][] = [
  ['manquant', 'Manquant'],
  ['possede', 'Possédé'],
  ['wishlist', 'Wishlist'],
];

export function BoutonStatut({ objetId, statut, nom }: { objetId: string; statut: string; nom: string }) {
  const [erreur, setErreur] = useState<string | null>(null);

  async function choisir(nouveau: Statut) {
    if (nouveau === statut) return;
    setErreur(null);
    try {
      await ecrire(`statut ${objetId} → ${nouveau}`, (db) => enregistrerStatut(db, objetId, nouveau));
    } catch (e) {
      setErreur(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <span role="group" aria-label={`Statut de ${nom}`} style={{ display: 'inline-flex', gap: '0.25rem', flexWrap: 'wrap' }}>
      {CHOIX.map(([valeur, libelle]) => {
        const actif = valeur === statut;
        return (
          <button key={valeur} type="button" aria-pressed={actif} onClick={() => choisir(valeur)}
                  style={{ fontWeight: actif ? 700 : 400, textDecoration: actif ? 'underline' : 'none' }}>
            {actif ? `✓ ${libelle}` : libelle}
          </button>
        );
      })}
      {erreur && <span className="erreur" role="alert">{erreur}</span>}
    </span>
  );
}
