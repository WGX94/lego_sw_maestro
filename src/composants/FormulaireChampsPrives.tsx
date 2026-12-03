import { useState } from 'react';
import { ecrire } from '../db/ecrire';
import { enregistrerChampsPrives, type ChampsPrives } from '../db/prives';
import { lireMontant } from '../metier/cote';

const LONGUEUR_MAX = 2000;
const TEXTES: [keyof Omit<ChampsPrives, 'prix_paye_centimes'>, string][] = [
  ['lieu', 'Lieu de trouvaille'],
  ['vendeur', 'Vendeur'],
  ['contexte', 'Contexte'],
  ['commentaires', 'Commentaires'],
];

export function FormulaireChampsPrives({ objetId, initial }: { objetId: string; initial: ChampsPrives }) {
  const [saisie, setSaisie] = useState({
    lieu: initial.lieu ?? '',
    vendeur: initial.vendeur ?? '',
    prix: initial.prix_paye_centimes === null ? '' : (initial.prix_paye_centimes / 100).toFixed(2).replace('.', ','),
    contexte: initial.contexte ?? '',
    commentaires: initial.commentaires ?? '',
  });
  const [message, setMessage] = useState<{ erreur: boolean; texte: string } | null>(null);

  async function valider(e: React.FormEvent) {
    e.preventDefault();
    try {
      for (const [cle, libelle] of TEXTES) {
        if (saisie[cle].length > LONGUEUR_MAX) {
          throw new Error(`${libelle} : ${saisie[cle].length} caractères, ${LONGUEUR_MAX} au maximum. Raccourcissez le texte.`);
        }
      }
      const vide = (t: string) => (t.trim() ? t : null);
      const champs: ChampsPrives = {
        lieu: vide(saisie.lieu),
        vendeur: vide(saisie.vendeur),
        prix_paye_centimes: lireMontant(saisie.prix),
        contexte: vide(saisie.contexte),
        commentaires: vide(saisie.commentaires),
      };
      await ecrire(`champs libres ${objetId}`, (db) => enregistrerChampsPrives(db, objetId, champs));
      setMessage({ erreur: false, texte: 'Notes enregistrées.' });
    } catch (err) {
      setMessage({ erreur: true, texte: err instanceof Error ? err.message : String(err) });
    }
  }

  const ligne = { display: 'grid', gap: '0.25rem', marginBottom: '0.75rem' } as const;
  return (
    <form onSubmit={valider}>
      {TEXTES.slice(0, 2).map(([cle, libelle]) => (
        <label key={cle} style={ligne}>{libelle}
          <input value={saisie[cle]} onChange={(e) => setSaisie({ ...saisie, [cle]: e.target.value })} style={{ minHeight: 44, fontSize: '1rem' }} />
        </label>
      ))}
      <label style={ligne}>Prix payé (€)
        <input inputMode="decimal" value={saisie.prix} placeholder="12,50" onChange={(e) => setSaisie({ ...saisie, prix: e.target.value })} style={{ minHeight: 44, fontSize: '1rem' }} />
      </label>
      {TEXTES.slice(2).map(([cle, libelle]) => (
        <label key={cle} style={ligne}>{libelle} ({saisie[cle].length} / {LONGUEUR_MAX})
          <textarea value={saisie[cle]} rows={3} onChange={(e) => setSaisie({ ...saisie, [cle]: e.target.value })} style={{ fontSize: '1rem' }} />
        </label>
      ))}
      {message && <p className={message.erreur ? 'erreur' : undefined} role={message.erreur ? 'alert' : 'status'}>{message.texte}</p>}
      <button type="submit">Enregistrer mes notes</button>
    </form>
  );
}
