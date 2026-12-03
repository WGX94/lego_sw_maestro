// Montants en centimes entiers, dates métier en jours civils AAAA-MM-JJ.

export function eurosEnCentimes(euros: number): number {
  return Math.round(euros * 100);
}

const FORMAT_EUROS = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });

export function formaterEuros(centimes: number): string {
  return FORMAT_EUROS.format(centimes / 100);
}

function jourCivil(date: string): number {
  const [a, m, j] = date.split('-').map(Number);
  return Date.UTC(a, m - 1, j) / 86_400_000;
}

function aujourdhui(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Une cote est « ancienne » strictement au-delà de 365 jours civils.
export function estAncienne(dateCote: string, reference: string = aujourdhui()): boolean {
  return jourCivil(reference) - jourCivil(dateCote) > 365;
}

// Saisie utilisateur « 12,50 » ou « 12.50 » : centimes, null si vide. Refuse le négatif et le texte.
export function lireMontant(saisie: string): number | null {
  const texte = saisie.trim().replace(/\s/g, '').replace(',', '.');
  if (!texte) return null;
  if (!/^-?\d+(\.\d{1,2})?$/.test(texte)) throw new Error('Prix payé illisible : saisissez un montant comme 12,50.');
  const euros = Number(texte);
  if (euros < 0) throw new Error('Le prix payé ne peut pas être négatif : saisissez 0 ou plus.');
  return eurosEnCentimes(euros);
}
