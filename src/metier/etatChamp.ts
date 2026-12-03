import type { Source } from '../db/objets';

export type EtatChamp = { etat: 'source'; source: Source } | { etat: 'a_verifier' };

type ObjetSource = { sources: Record<string, Source>; a_verifier: string[] };

// Passage obligé de l'affichage : un champ vide, sans source ou cité dans a_verifier est « à vérifier ».
export function etatChamp(objet: ObjetSource, champ: string, valeur: unknown): EtatChamp {
  const source = objet.sources[champ];
  if (valeur === null || valeur === undefined || valeur === '' || !source || objet.a_verifier.includes(champ)) {
    return { etat: 'a_verifier' };
  }
  return { etat: 'source', source };
}
