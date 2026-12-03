import { useSyncExternalStore } from 'react';
import { changementsBase, lireVersionBase } from './ecrire';

// Compteur qui change après chaque écriture réussie : à mettre dans les dépendances des lectures.
export function useVersionBase(): number {
  return useSyncExternalStore((prevenir) => {
    changementsBase.addEventListener('change', prevenir);
    return () => changementsBase.removeEventListener('change', prevenir);
  }, lireVersionBase);
}
