import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { importerCollection } from '../metier/importer';

const CATEGORIES_INDISPONIBLES = ['Synthétiseurs', 'Calculatrices', 'Consoles de jeux', 'Ordinateurs'];

export function Onboarding() {
  const navigate = useNavigate();
  const [legoCoche, setLegoCoche] = useState(false);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function valider(e: React.FormEvent) {
    e.preventDefault();
    if (!legoCoche) {
      setErreur('Cochez LEGO Star Wars pour importer votre collection.');
      return;
    }
    setErreur(null);
    setEnCours(true);
    try {
      const { default: fichier } = await import('../../output/lego_star_wars.json');
      const compteRendu = await importerCollection(fichier);
      navigate('/liste', { replace: true, state: { compteRendu } });
    } catch (err) {
      console.error('[onboarding] import impossible', err);
      setErreur(err instanceof Error ? err.message : String(err));
      setEnCours(false);
    }
  }

  return (
    <main>
      <h1>Quelle collection suivez-vous ?</h1>
      <form onSubmit={valider}>
        <fieldset style={{ border: 'none', padding: 0 }}>
          <legend>Choisissez vos catégories</legend>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minHeight: 44 }}>
            <input type="checkbox" checked={legoCoche} onChange={(e) => setLegoCoche(e.target.checked)} />
            LEGO Star Wars
          </label>
          {CATEGORIES_INDISPONIBLES.map((nom) => (
            <label key={nom} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minHeight: 44, color: '#595959' }}>
              <input type="checkbox" disabled />
              {nom} (base non disponible)
            </label>
          ))}
        </fieldset>
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button type="submit" disabled={enCours}>
          {enCours ? 'Import en cours…' : 'Importer ma collection'}
        </button>
      </form>
    </main>
  );
}
