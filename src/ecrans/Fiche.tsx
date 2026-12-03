import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { baseOuverte } from '../db/ouvrir';
import { lireObjet, type ObjetFiche } from '../db/objets';
import { useVersionBase } from '../db/useVersionBase';
import { lireChampsPrives } from '../db/prives';
import { ChampSource } from '../composants/ChampSource';
import { BoutonStatut } from '../composants/BoutonStatut';
import { FormulaireChampsPrives } from '../composants/FormulaireChampsPrives';
import { estAncienne, formaterEuros } from '../metier/cote';
import { estHttps } from '../metier/url';

const SITES_ANNONCES: [string, string][] = [
  ['ebay', 'eBay'],
  ['leboncoin', 'Leboncoin'],
  ['vinted', 'Vinted'],
  ['bricklink', 'BrickLink'],
];

function texteCote(o: ObjetFiche): string | null {
  if (o.occasion_min_centimes === null || o.occasion_max_centimes === null) return null;
  const fourchette = `${formaterEuros(o.occasion_min_centimes)} à ${formaterEuros(o.occasion_max_centimes)}`;
  if (!o.occasion_date) return fourchette;
  return `${fourchette}, relevée le ${o.occasion_date}${estAncienne(o.occasion_date) ? ' (ancienne)' : ''}`;
}

export function Fiche() {
  const id = useParams().id ?? '';
  const version = useVersionBase();
  const lecture = useMemo(() => {
    try {
      const db = baseOuverte();
      return { objet: lireObjet(db, id), prives: lireChampsPrives(db, id), erreur: null };
    } catch (erreur) {
      console.error(`[fiche] lecture impossible pour l'objet ${id}`, erreur);
      return { objet: null, prives: null, erreur: 'Lecture de la fiche impossible : rechargez la page.' };
    }
  }, [id, version]);

  const retour = <Link to="/liste">Retour à la liste</Link>;
  if (lecture.erreur) return <main>{retour}<p className="erreur" role="alert">{lecture.erreur}</p></main>;
  const o = lecture.objet;
  if (!o) return <main>{retour}<p>Ce set n'existe pas dans votre collection. Revenez à la liste pour en choisir un autre.</p></main>;

  const sourcePhoto = o.sources.image_url;
  const liensDoc = [...new Set(Object.values(o.sources).map((s) => s.url).filter(estHttps))];
  const champ = (cle: string, libelle: string, valeur: string | number | null) => (
    <>
      <dt>{libelle}</dt>
      <dd><ChampSource objet={o} champ={cle} libelle={libelle} valeur={valeur} /></dd>
    </>
  );

  return (
    <main>
      {retour}
      <h1>{o.numero_set} : <ChampSource objet={o} champ="nom" libelle="Nom" valeur={o.nom} /></h1>

      <p>Statut : <BoutonStatut objetId={o.id} statut={o.statut} nom={o.nom} /></p>

      <figure style={{ margin: 0 }}>
        {estHttps(o.image_url) ? (
          <img src={o.image_url} alt={`Set LEGO ${o.numero_set} ${o.nom}`} loading="lazy" style={{ maxWidth: '100%' }} />
        ) : (
          <p><ChampSource objet={o} champ="image_url" libelle="Photo" valeur={null} /></p>
        )}
        <figcaption>
          Source de la photo : <ChampSource objet={o} champ="image_url" libelle="Source de la photo" valeur={sourcePhoto?.source ?? null} />
          {' '}· Licence : <ChampSource objet={o} champ="licence_photo" libelle="Licence de la photo" valeur={null} />
        </figcaption>
      </figure>

      <h2>Caractéristiques</h2>
      <dl>
        {champ('annee', 'Année', o.annee)}
        {champ('nb_pieces', 'Pièces', o.nb_pieces)}
        {champ('nb_minifigs', 'Minifigs', o.nb_minifigs)}
        {champ('gamme', 'Gamme', o.gamme)}
        {champ('ere', 'Ère', o.ere)}
        {champ('prix_lancement_eur', 'Prix de lancement', o.prix_lancement_centimes === null ? null : formaterEuros(o.prix_lancement_centimes))}
        {champ('retire', 'Retiré de la vente', o.retire === null ? null : o.retire ? 'oui' : 'non')}
      </dl>

      <h2>Cote occasion</h2>
      <p>
        <ChampSource objet={o} champ="occasion" libelle="Cote occasion" valeur={texteCote(o)} />
        {o.occasion_source && ` (source : ${o.occasion_source})`}
      </p>

      <h2>Histoire</h2>
      <p><ChampSource objet={o} champ="histoire" libelle="Histoire" valeur={null} /></p>

      <h2>Voir les annonces</h2>
      <p style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {SITES_ANNONCES.map(([cle, nom]) => {
          const url = o.liens_annonces[cle];
          return estHttps(url) ? (
            <a key={cle} href={url} target="_blank" rel="noopener noreferrer"
               style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 0.75rem', border: '1px solid #1a1a1a' }}>
              {nom}
            </a>
          ) : (
            <span key={cle}>{nom} : lien absent ou non sécurisé (à vérifier)</span>
          );
        })}
      </p>

      <h2>Mes notes (restent sur cet appareil)</h2>
      {lecture.prives && <FormulaireChampsPrives key={o.id} objetId={o.id} initial={lecture.prives} />}

      <h2>Documentation</h2>
      {liensDoc.length ? (
        <ul>{liensDoc.map((url) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{new URL(url).hostname}</a></li>)}</ul>
      ) : (
        <p>Aucune source documentée pour ce set (à vérifier).</p>
      )}
    </main>
  );
}
