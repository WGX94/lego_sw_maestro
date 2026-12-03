import type { Database } from 'sql.js';
import { baseOuverte, restaurerBase, sauverOctets } from './ouvrir';

export const MESSAGE_ESPACE = 'Espace insuffisant : libérez de la place puis réessayez';

// Prévient les écrans qu'une écriture a abouti : ils relisent la base (voir useVersionBase).
export const changementsBase = new EventTarget();
let versionBase = 0;
export const lireVersionBase = () => versionBase;

// Dernier état connu comme sauvegardé : sert à revenir en arrière si la sauvegarde échoue.
let dernierEtat: Uint8Array | null = null;

export function memoriserEtat(octets: Uint8Array): void {
  dernierEtat = octets;
}

function estManqueDePlace(erreur: unknown): boolean {
  if (erreur instanceof DOMException && erreur.name === 'QuotaExceededError') return true;
  return erreur instanceof Error && /SQLITE_FULL|database or disk is full/i.test(erreur.message);
}

function messagePanne(erreur: unknown): string {
  if (estManqueDePlace(erreur)) return MESSAGE_ESPACE;
  const cause = erreur instanceof Error ? erreur.message : String(erreur);
  return `L'enregistrement a échoué (${cause}) : rien n'a été modifié, réessayez.`;
}

// Toute écriture passe ici : une transaction, puis la sauvegarde. Si l'une échoue, rien n'est écrit.
export async function ecrire<T>(operation: string, fn: (db: Database) => T): Promise<T> {
  const db = baseOuverte();
  let resultat: T;
  db.run('BEGIN');
  try {
    resultat = fn(db);
    db.run('COMMIT');
  } catch (erreur) {
    db.run('ROLLBACK');
    console.error(`[ecrire] ${operation} : transaction annulée`, erreur);
    throw new Error(messagePanne(erreur), { cause: erreur });
  }

  const octets = db.export();
  try {
    await sauverOctets(octets);
  } catch (erreur) {
    console.error(`[ecrire] ${operation} : sauvegarde IndexedDB impossible, retour à l'état précédent`, erreur);
    restaurerBase(dernierEtat);
    throw new Error(messagePanne(erreur), { cause: erreur });
  }
  dernierEtat = octets;
  versionBase++;
  changementsBase.dispatchEvent(new Event('change'));
  return resultat;
}
