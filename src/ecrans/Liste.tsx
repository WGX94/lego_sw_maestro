import { useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useVirtualizer } from '@tanstack/react-virtual';
import { baseOuverte } from '../db/ouvrir';
import { listerObjets } from '../db/objets';
import { useVersionBase } from '../db/useVersionBase';
import { importerFichierEmbarque, normaliserRecherche, type CompteRendu } from '../metier/importer';
import { ChampSource } from '../composants/ChampSource';
import { BoutonStatut } from '../composants/BoutonStatut';

export function Liste() {
  const compteRenduOnboarding = (useLocation().state as { compteRendu?: CompteRendu } | null)?.compteRendu;
  const [compteRenduReimport, setCompteRenduReimport] = useState<CompteRendu | null>(null);
  const compteRendu = compteRenduReimport ?? compteRenduOnboarding;
  const [reimportEnCours, setReimportEnCours] = useState(false);
  const [erreurEcriture, setErreurEcriture] = useState<string | null>(null);
  const [recherche, setRecherche] = useState('');
  const version = useVersionBase();
  const { objets, erreurLecture } = useMemo(() => {
    try {
      return { objets: listerObjets(baseOuverte(), normaliserRecherche(recherche)), erreurLecture: null };
    } catch (erreur) {
      console.error(`[liste] lecture impossible pour la recherche « ${recherche} »`, erreur);
      return { objets: [], erreurLecture: 'Lecture de la collection impossible : rechargez la page.' };
    }
  }, [recherche, version]);

  async function reimporter() {
    setReimportEnCours(true);
    setErreurEcriture(null);
    try {
      setCompteRenduReimport(await importerFichierEmbarque());
    } catch (erreur) {
      console.error('[liste] réimport impossible', erreur);
      setErreurEcriture(erreur instanceof Error ? erreur.message : String(erreur));
    } finally {
      setReimportEnCours(false);
    }
  }
  const conteneur = useRef<HTMLDivElement>(null);
  const virtualiseur = useVirtualizer({
    count: objets.length,
    getScrollElement: () => conteneur.current,
    estimateSize: () => 64,
    overscan: 10,
  });

  return (
    <main>
      <h1>Ma collection LEGO Star Wars</h1>
      {compteRendu && (
        <p role="status">
          {compteRendu.importes} sets importés, {compteRendu.ignores} objets ignorés.
        </p>
      )}
      <button type="button" onClick={reimporter} disabled={reimportEnCours}>
        {reimportEnCours ? 'Réimport en cours…' : 'Réimporter le catalogue'}
      </button>
      {erreurEcriture && <p className="erreur" role="alert">{erreurEcriture}</p>}
      {erreurLecture && <p className="erreur" role="alert">{erreurLecture}</p>}
      <label htmlFor="recherche">Rechercher un set (nom ou numéro)</label>
      <input
        id="recherche"
        type="search"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="x-wing, 7140…"
      />
      <p aria-live="polite">{objets.length} sets</p>
      {objets.length === 0 && recherche && <p>Aucun set ne correspond à « {recherche} ». Essayez un autre nom ou numéro.</p>}
      <div ref={conteneur} style={{ height: '70vh', overflow: 'auto' }}>
        <ul style={{ height: virtualiseur.getTotalSize(), position: 'relative', margin: 0, padding: 0, listStyle: 'none' }}>
          {virtualiseur.getVirtualItems().map((ligne) => {
            const o = objets[ligne.index];
            return (
              <li
                key={o.id}
                style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: ligne.size,
                  transform: `translateY(${ligne.start}px)`,
                  display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid #ddd',
                }}
              >
                <strong style={{ minWidth: '5rem' }}>
                  <ChampSource objet={o} champ="numero_set" libelle="Numéro" valeur={o.numero_set} />
                </strong>
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <Link to={`/fiche/${encodeURIComponent(o.id)}`}>
                    <ChampSource objet={o} champ="nom" libelle="Nom" valeur={o.nom} />
                  </Link>
                </span>
                <ChampSource objet={o} champ="annee" libelle="Année" valeur={o.annee} />
                <BoutonStatut objetId={o.id} statut={o.statut} nom={o.nom} />
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
