import { useState } from 'react';
import { SETS_XWING } from '../config.js';
import { BadgeAVerifier, VignetteSet } from './Graphiques.jsx';

const STATUTS = [
  { cle: 'possede', libelle: 'Possédé' },
  { cle: 'manquant', libelle: 'Manquant' },
  { cle: 'wishlist', libelle: 'Wishlist' },
];

function Cadre({ titre, children, className = '' }) {
  return (
    <div className={`trait overflow-hidden rounded-2xl border bg-carte shadow-[0_8px_24px_-12px_rgba(30,41,59,0.35)] ${className}`}>
      <div className="trait flex items-center gap-2 border-b px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-orange" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-bleu opacity-40" aria-hidden="true" />
        <span className="texte-doux ml-2 truncate font-titre text-xs font-medium">{titre}</span>
      </div>
      {children}
    </div>
  );
}

function Source({ children = 'Rebrickable' }) {
  return <span className="text-xs text-bleu underline decoration-dotted underline-offset-2">{children}</span>;
}

// Aperçu jouable de la liste : recherche réelle sur les sets « x-wing » du catalogue et statut en une touche.
export function ListeApercu() {
  const [recherche, setRecherche] = useState('x-wing');
  const [statuts, setStatuts] = useState({ '7140': 'possede', '75355': 'wishlist' });
  const q = recherche.trim().toLowerCase();
  const resultats = SETS_XWING.filter((s) => !q || s.nom.toLowerCase().includes(q) || s.numero.includes(q));

  return (
    <Cadre titre="CollecTrack · Ma collection LEGO Star Wars">
      <div className="p-4">
        <label className="block">
          <span className="sr-only">Rechercher un set par nom ou numéro</span>
          <input
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="trait w-full rounded-lg border bg-papier px-3 py-2.5 text-base text-encre"
            placeholder="Nom ou numéro, par exemple 7140"
          />
        </label>
        <p className="texte-doux mt-2 text-xs" aria-live="polite">
          {resultats.length} set{resultats.length > 1 ? 's' : ''} sur cet extrait du catalogue
        </p>
        <ul className="mt-2 divide-y divide-encre/10">
          {resultats.map((s) => {
            const actif = statuts[s.numero] ?? 'manquant';
            return (
              <li key={s.numero} className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate font-medium">
                    <span className="font-titre text-bleu">{s.numero}</span> {s.nom}
                  </p>
                  <p className="texte-doux text-xs">
                    {s.annee} · {s.pieces.toLocaleString('fr-FR')} pièces
                  </p>
                </div>
                <div className="flex shrink-0 gap-1" role="group" aria-label={`Statut du set ${s.numero}`}>
                  {STATUTS.map((st) => (
                    <button
                      key={st.cle}
                      type="button"
                      aria-pressed={actif === st.cle}
                      onClick={() => setStatuts((p) => ({ ...p, [s.numero]: st.cle }))}
                      className={`min-h-9 rounded-md px-2.5 text-xs font-medium transition ${
                        actif === st.cle
                          ? st.cle === 'possede'
                            ? 'bg-encre text-carte'
                            : 'border-2 border-encre bg-carte text-encre'
                          : 'texte-doux hover:bg-papier'
                      }`}
                    >
                      {actif === st.cle && st.cle === 'possede' ? '✓ ' : ''}
                      {st.libelle}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
          {resultats.length === 0 && (
            <li className="texte-doux py-4 text-sm">Aucun set de cet extrait ne correspond. Essayez « x-wing » ou « 7140 ».</li>
          )}
        </ul>
      </div>
    </Cadre>
  );
}

function Ligne({ libelle, valeur, aVerifier }) {
  return (
    <div className="trait flex items-baseline justify-between gap-3 border-b py-2 last:border-b-0">
      <dt className="texte-doux text-sm">{libelle}</dt>
      <dd className="flex flex-wrap items-baseline justify-end gap-x-2 gap-y-1 text-right">
        <span className="font-medium">{valeur}</span>
        {aVerifier ? <BadgeAVerifier /> : <Source />}
      </dd>
    </div>
  );
}

// Fiche réelle du set 75355 telle que la base la porte : trois champs sourcés, trois champs à vérifier.
export function FicheApercu({ className = '' }) {
  return (
    <Cadre titre="Fiche · 75355" className={className}>
      <div className="p-4 sm:p-5">
        <div className="trait overflow-hidden rounded-xl border">
          <VignetteSet className="h-32 w-full sm:h-40" />
        </div>
        <p className="texte-doux mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          Photo : <Source>Rebrickable</Source> · Licence : <BadgeAVerifier />
        </p>
        <h3 className="mt-3 text-xl font-bold">X-Wing Starfighter</h3>
        <dl className="mt-2">
          <Ligne libelle="Année" valeur="2023" />
          <Ligne libelle="Pièces" valeur="1 949" />
          <Ligne libelle="Gamme" valeur="UCS" aVerifier />
          <Ligne libelle="Prix de lancement" valeur="239,99 €" aVerifier />
          <Ligne libelle="Occasion" valeur="" aVerifier />
        </dl>
      </div>
    </Cadre>
  );
}

// Zoom sur la façon dont la fiche relie une valeur à sa source, et liste les pages d'origine.
export function SourcesApercu() {
  return (
    <Cadre titre="Fiche · 75355 · D'où viennent ces chiffres ?">
      <div className="space-y-5 p-4 sm:p-5">
        <div>
          <p className="texte-doux text-xs">Au survol d'un champ</p>
          <div className="relative mb-9 mt-2 inline-block">
            <p className="trait rounded-lg border bg-papier px-3 py-2">
              Pièces : <strong className="font-titre">1 949</strong>
            </p>
            <p className="absolute left-8 top-full mt-1.5 whitespace-nowrap rounded-md bg-encre px-2.5 py-1.5 text-xs text-carte shadow">
              Source : rebrickable
            </p>
          </div>
        </div>
        <div>
          <p className="texte-doux text-xs">Champ sans source publique</p>
          <p className="voile-ambre mt-2 flex flex-wrap items-center gap-2 rounded-lg px-3 py-2">
            Gamme : <strong className="font-titre">UCS</strong> <BadgeAVerifier />
          </p>
          <p className="texte-doux mt-1.5 text-xs">Lu à voix haute par le lecteur d'écran : « Gamme : UCS, à vérifier ».</p>
        </div>
        <div>
          <p className="texte-doux text-xs">En bas de fiche, rubrique Documentation</p>
          <p className="mt-2 flex items-center gap-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-bleu" aria-hidden="true" />
            <span className="text-bleu underline underline-offset-2">rebrickable.com</span>
            <span className="texte-doux text-xs">page d'origine du set</span>
          </p>
        </div>
      </div>
    </Cadre>
  );
}

const ANNONCES = ['eBay', 'Leboncoin', 'Vinted', 'BrickLink'];

export function CoteApercu() {
  return (
    <Cadre titre="Fiche · 75355 · Cote et annonces">
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="voile-bleu rounded-xl p-3">
            <p className="texte-doux text-xs">Prix de lancement</p>
            <p className="font-titre text-2xl font-bold">239,99 €</p>
            <BadgeAVerifier />
          </div>
          <div className="voile-ambre rounded-xl p-3">
            <p className="texte-doux text-xs">Fourchette occasion</p>
            <p className="font-titre text-2xl font-bold text-ambre">?</p>
            <BadgeAVerifier texte="à vérifier, pas de prix inventé" />
          </div>
        </div>
        <p className="texte-doux mt-3 text-xs">Une cote datée de plus de 365 jours porte la mention « ancienne ».</p>
        <p className="mt-4 text-sm font-medium">Chercher « lego 75355 » sur :</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {ANNONCES.map((site) => (
            <span key={site} className="trait flex min-h-11 items-center justify-center rounded-lg border bg-papier text-sm font-medium">
              {site} ↗
            </span>
          ))}
        </div>
      </div>
    </Cadre>
  );
}

const NOTES = [
  ['Lieu de trouvaille', 'Brocante, Lyon'],
  ['Vendeur', 'Particulier'],
  ['Prix payé', '180,00 €'],
  ['Contexte', 'Boîte ouverte, notice présente'],
];

export function NotesApercu() {
  return (
    <Cadre titre="Fiche · 7140 · Mes notes">
      <div className="p-4 sm:p-5">
        <dl className="grid gap-3 sm:grid-cols-2">
          {NOTES.map(([libelle, valeur]) => (
            <div key={libelle}>
              <dt className="texte-doux text-xs">{libelle}</dt>
              <dd className="trait mt-1 rounded-lg border bg-papier px-3 py-2 text-sm">{valeur}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex items-center gap-2 text-sm font-medium">
          <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
            <rect x="3" y="7" width="10" height="7" rx="1.5" fill="#1E293B" />
            <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#1E293B" strokeWidth="1.6" />
          </svg>
          Enregistré sur cet appareil uniquement
        </p>
      </div>
    </Cadre>
  );
}
