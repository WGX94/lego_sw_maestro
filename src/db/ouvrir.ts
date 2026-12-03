import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';
import { migrations, VERSION_APP } from './migrations';

const NOM_IDB = 'collecttrack';
const MAGASIN = 'fichiers';
const CLE = 'collecttrack.db';

let SQL: SqlJsStatic | null = null;
let base: Database | null = null;

export function baseOuverte(): Database {
  if (!base) throw new Error('Base non ouverte : ouvrirBase() doit être appelée au démarrage.');
  return base;
}

// Remet en mémoire l'état déjà sauvegardé (après une écriture qui n'a pas pu être persistée).
export function restaurerBase(octets: Uint8Array | null): void {
  if (!SQL) throw new Error('sql.js non chargé.');
  base?.close();
  base = octets ? new SQL.Database(octets) : new SQL.Database();
}

function ouvrirIdb(): Promise<IDBDatabase> {
  return new Promise((resoudre, rejeter) => {
    const requete = indexedDB.open(NOM_IDB, 1);
    requete.onupgradeneeded = () => requete.result.createObjectStore(MAGASIN);
    requete.onsuccess = () => resoudre(requete.result);
    requete.onerror = () => rejeter(requete.error);
  });
}

async function lireOctets(): Promise<Uint8Array | null> {
  const idb = await ouvrirIdb();
  try {
    return await new Promise((resoudre, rejeter) => {
      const requete = idb.transaction(MAGASIN, 'readonly').objectStore(MAGASIN).get(CLE);
      requete.onsuccess = () => resoudre((requete.result as Uint8Array | undefined) ?? null);
      requete.onerror = () => rejeter(requete.error);
    });
  } finally {
    idb.close();
  }
}

export async function sauverOctets(octets: Uint8Array): Promise<void> {
  const idb = await ouvrirIdb();
  try {
    await new Promise<void>((resoudre, rejeter) => {
      const tx = idb.transaction(MAGASIN, 'readwrite');
      tx.objectStore(MAGASIN).put(octets, CLE);
      tx.oncomplete = () => resoudre();
      tx.onerror = () => rejeter(tx.error);
      tx.onabort = () => rejeter(tx.error ?? new Error('Sauvegarde IndexedDB annulée.'));
    });
  } finally {
    idb.close();
  }
}

export async function ouvrirBase(): Promise<{ db: Database; octets: Uint8Array }> {
  SQL = await initSqlJs({ locateFile: () => wasmUrl });
  const existants = await lireOctets();
  const db = existants ? new SQL.Database(existants) : new SQL.Database();

  const version = Number(db.exec('PRAGMA user_version')[0].values[0][0]);
  if (version > VERSION_APP) {
    db.close();
    throw new Error(
      `Cette base vient d'une version plus récente de CollecTrack (v${version}, l'app connaît v${VERSION_APP}) : mettez l'application à jour pour l'ouvrir.`,
    );
  }

  if (version < VERSION_APP) {
    db.run('BEGIN');
    try {
      for (let v = version; v < VERSION_APP; v++) db.exec(migrations[v]);
      db.run(`PRAGMA user_version = ${VERSION_APP}`);
      db.run('COMMIT');
    } catch (erreur) {
      db.run('ROLLBACK');
      db.close();
      throw new Error(`Migration de la base v${version} vers v${VERSION_APP} impossible`, { cause: erreur });
    }
    await sauverOctets(db.export());
  }

  base = db;
  return { db, octets: db.export() };
}
