import { ecrire } from '../db/ecrire';
import { eurosEnCentimes } from './cote';
import { enregistrerCatalogue, type LigneCatalogue, type Source } from '../db/objets';

export type CompteRendu = { importes: number; ignores: number };

export function normaliserNumero(brut: unknown): string | null {
  if (typeof brut !== 'string' && typeof brut !== 'number') return null;
  const numero = String(brut).replace(/\s+/g, '').toUpperCase().replace(/-1$/, '');
  return /^[A-Z0-9]{2,12}$/.test(numero) ? numero : null;
}

export function normaliserRecherche(texte: string): string {
  return texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function entierOuNull(v: unknown): number | null {
  return Number.isInteger(v) ? (v as number) : null;
}

function texteOuNull(v: unknown): string | null {
  return typeof v === 'string' && v.trim() ? v.trim() : null;
}

function objetOuVide<T>(v: unknown): Record<string, T> {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, T>) : {};
}

// Fonction pure : transforme le fichier en lignes prêtes à écrire, et compte les objets écartés.
export function preparerImport(fichier: unknown): { lignes: LigneCatalogue[]; ignores: number } {
  const objets = (fichier as { objets?: unknown })?.objets;
  if (!Array.isArray(objets)) throw new Error('Fichier de collection illisible : la liste « objets » est absente.');

  const lignes: LigneCatalogue[] = [];
  let ignores = 0;
  for (const brut of objets as Record<string, unknown>[]) {
    const categorie = typeof brut?.categorie === 'string' ? brut.categorie : '';
    const nom = typeof brut?.nom === 'string' ? brut.nom.trim() : '';
    const numero_set = normaliserNumero(brut?.numero_set);
    if (!categorie || !nom || !numero_set) {
      ignores++;
      console.warn('[import] objet ignoré (catégorie, nom ou numéro invalide)', brut);
      continue;
    }
    lignes.push({
      id: `${categorie}:${numero_set}`,
      categorie,
      numero_set,
      nom,
      annee: entierOuNull(brut.annee),
      // Rebrickable note 0 pièce pour les packs : valeur inconnue, donc absente (affichée « à vérifier »).
      nb_pieces: (entierOuNull(brut.nb_pieces) ?? 0) >= 1 ? (brut.nb_pieces as number) : null,
      nb_minifigs: entierOuNull(brut.nb_minifigs),
      gamme: texteOuNull(brut.gamme),
      ere: texteOuNull(brut.ere),
      prix_lancement_centimes:
        typeof brut.prix_lancement_eur === 'number' && brut.prix_lancement_eur >= 0 ? eurosEnCentimes(brut.prix_lancement_eur) : null,
      retire: typeof brut.retire === 'boolean' ? Number(brut.retire) : null,
      image_url: typeof brut.image_url === 'string' ? brut.image_url : null,
      sources: objetOuVide<Source>(brut.sources),
      a_verifier: Array.isArray(brut.a_verifier) ? brut.a_verifier.map(String) : [],
      liens_annonces: objetOuVide<string>(brut.liens_annonces),
      recherche: normaliserRecherche(`${nom} ${numero_set}`),
    });
  }
  return { lignes, ignores };
}

// Le fichier embarqué est chargé à la demande : il pèse 1,7 Mo.
export async function importerFichierEmbarque(): Promise<CompteRendu> {
  const { default: fichier } = await import('../../output/lego_star_wars.json');
  return importerCollection(fichier);
}

export async function importerCollection(fichier: unknown): Promise<CompteRendu> {
  const { lignes, ignores } = preparerImport(fichier);
  await ecrire('import de la collection', (db) => enregistrerCatalogue(db, lignes));
  return { importes: lignes.length, ignores };
}
