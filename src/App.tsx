import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ouvrirBase } from './db/ouvrir';
import { memoriserEtat } from './db/ecrire';
import { compterObjets } from './db/objets';
import { Onboarding } from './ecrans/Onboarding';
import { Liste } from './ecrans/Liste';
import { Fiche } from './ecrans/Fiche';

type Etat = { phase: 'ouverture' } | { phase: 'erreur'; message: string } | { phase: 'prete'; nbObjets: number };

export function App() {
  const [etat, setEtat] = useState<Etat>({ phase: 'ouverture' });

  useEffect(() => {
    ouvrirBase()
      .then(({ db, octets }) => {
        memoriserEtat(octets);
        setEtat({ phase: 'prete', nbObjets: compterObjets(db) });
      })
      .catch((erreur) => {
        console.error("[app] ouverture de la base impossible", erreur);
        setEtat({ phase: 'erreur', message: erreur instanceof Error ? erreur.message : String(erreur) });
      });
  }, []);

  if (etat.phase === 'ouverture') return <main><p>Ouverture de votre collection…</p></main>;
  if (etat.phase === 'erreur') return <main><p className="erreur" role="alert">{etat.message}</p></main>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={etat.nbObjets > 0 ? '/liste' : '/onboarding'} replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/liste" element={<Liste />} />
        <Route path="/fiche/:id" element={<Fiche />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
