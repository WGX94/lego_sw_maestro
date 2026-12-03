import { useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useVirtualizer } from '@tanstack/react-virtual';
import { baseOuverte } from '../db/ouvrir';
import { listerObjets } from '../db/objets';
import { normaliserRecherche, type CompteRendu } from '../metier/importer';
import { ChampSource } from '../composants/ChampSource';

const LIBELLES_STATUT: Record<string, string> = { manquant: 'manquant', possede: 'possédé', wishlist: 'souhaité' };

export function Liste() {
  const compteRendu = (useLocation().state as { compteRendu?: CompteRendu } | null)?.compteRendu;
  const [recherche, setRecherche] = useState('');
  const objets = useMemo(() => listerObjets(baseOuverte(), normaliserRecherche(recherche)), [recherche]);
  const conteneur = useRef<HTMLDivElement>(null);
  const virtualiseur = useVirtualizer({
    count: objets.length,
    getScrollElement: () => conteneur.current,
    estimateSize: () => 56,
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
            const statut = LIBELLES_STATUT[o.statut] ?? o.statut;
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
                  <ChampSource objet={o} champ="nom" libelle="Nom" valeur={o.nom} />
                </span>
                <ChampSource objet={o} champ="annee" libelle="Année" valeur={o.annee} />
                <span aria-label={`Statut : ${statut}`}>{statut}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
