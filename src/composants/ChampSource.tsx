import type { Source } from '../db/objets';
import { etatChamp } from '../metier/etatChamp';

type Props = {
  objet: { sources: Record<string, Source>; a_verifier: string[] };
  champ: string;
  libelle: string;
  valeur: string | number | null;
};

export function ChampSource({ objet, champ, libelle, valeur }: Props) {
  const etat = etatChamp(objet, champ, valeur);
  if (etat.etat === 'a_verifier') {
    return (
      <span aria-label={`${libelle} : ${valeur ?? 'inconnu'}, à vérifier`}>
        {valeur ?? ''} <em style={{ color: '#8a4b00' }}>(à vérifier)</em>
      </span>
    );
  }
  return <span title={`Source : ${etat.source.source}`}>{valeur}</span>;
}
