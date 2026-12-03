import { CHIFFRES, LIEN_APP } from './config.js';
import { BadgeAVerifier, BoutonApp, Logo, MotifTenons } from './composants/Graphiques.jsx';
import { CoteApercu, FicheApercu, ListeApercu, NotesApercu, SourcesApercu } from './composants/Apercus.jsx';

function Conteneur({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

function Entete() {
  return (
    <header className="trait sticky top-0 z-20 border-b bg-papier/90 backdrop-blur-sm">
      <Conteneur className="flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-2.5 font-titre text-lg font-bold">
          <Logo />
          CollecTrack
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-7 text-sm font-medium md:flex">
          <a href="#fonctionnalites" className="hover:text-bleu">Fonctionnalités</a>
          <a href="#confiance" className="hover:text-bleu">Vos données</a>
          <a href="#faq" className="hover:text-bleu">Questions</a>
        </nav>
        <BoutonApp petit>Essayer</BoutonApp>
      </Conteneur>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" data-name="hero" className="relative overflow-hidden">
      <MotifTenons className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[55%] lg:block" />
      <Conteneur className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="trait inline-flex rounded-full border bg-carte px-3 py-1 text-sm font-medium">
            Prototype web · catalogue relevé le {CHIFFRES.dateReleve}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
            Sachez quels sets LEGO Star Wars vous avez, et d'où vient chaque chiffre.
          </h1>
          <p className="texte-doux mt-6 max-w-xl text-lg leading-relaxed">
            CollecTrack charge les {CHIFFRES.sets} sets du catalogue, relie chaque donnée à sa source et marque{' '}
            <BadgeAVerifier /> tout ce qui n'en a pas. Vous cochez « Possédé » en une touche. Vos notes restent sur votre
            appareil.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BoutonApp />
            <a
              href="#fiche"
              className="inline-flex min-h-11 items-center rounded-lg px-4 font-medium text-bleu underline-offset-4 hover:underline"
            >
              Voir une fiche en détail
            </a>
          </div>
          <p className="texte-doux mt-5 text-sm">Sans compte, sans installation : ça s'ouvre dans le navigateur.</p>
        </div>
        <FicheApercu className="lg:rotate-[1.2deg]" />
      </Conteneur>
    </section>
  );
}

const PREUVES = [
  { valeur: CHIFFRES.sets, texte: `sets LEGO Star Wars, de ${CHIFFRES.anneeMin} à ${CHIFFRES.anneeMax}` },
  { valeur: CHIFFRES.champsSources, texte: 'champs reliés à une source datée' },
  { valeur: CHIFFRES.champsAVerifier, texte: 'champs sans source fiable, affichés « à vérifier »' },
  { valeur: CHIFFRES.sitesAnnonces, texte: "sites d'annonces ouverts en un lien" },
];

function Preuves() {
  return (
    <section id="preuves" data-name="preuves" className="bg-encre py-14 text-papier">
      <Conteneur>
        <h2 className="max-w-2xl text-2xl font-bold sm:text-3xl">
          Pas encore d'avis d'utilisateurs à vous montrer. Voici des chiffres que vous pouvez vérifier.
        </h2>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PREUVES.map((p) => (
            <div key={p.texte} className="border-l-4 border-orange pl-4">
              <dt className="font-titre text-4xl font-bold">{p.valeur}</dt>
              <dd className="mt-1 text-sm leading-snug opacity-85">{p.texte}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-sm opacity-80">
          Source du catalogue : Rebrickable, relevé du {CHIFFRES.dateReleve}. Les 50 champs « à vérifier » sont des gammes,
          des ères et des prix de lancement saisis sans source publique : CollecTrack le dit au lieu de le cacher.
        </p>
      </Conteneur>
    </section>
  );
}

function Bloc({ id, surtitre, titre, children, apercu, inverse }) {
  return (
    <div id={id} className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16">
      <div className={inverse ? 'lg:order-2' : ''}>
        <p className="font-titre text-sm font-bold uppercase tracking-wider text-orange">{surtitre}</p>
        <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{titre}</h3>
        <div className="texte-doux mt-4 space-y-3 text-base leading-relaxed">{children}</div>
      </div>
      <div className={inverse ? 'lg:order-1' : ''}>{apercu}</div>
    </div>
  );
}

function Fonctionnalites() {
  return (
    <section id="fonctionnalites" data-name="fonctionnalites" className="py-16 sm:py-24">
      <Conteneur>
        <h2 className="max-w-3xl text-3xl font-bold sm:text-4xl">Que fait CollecTrack, concrètement ?</h2>
        <p className="texte-doux mt-4 max-w-2xl text-lg">
          CollecTrack est une application web de suivi de collection qui relie chaque donnée à sa source, pour les
          collectionneurs de LEGO Star Wars. Quatre gestes, montrés tels qu'ils fonctionnent aujourd'hui.
        </p>

        <Bloc
          surtitre="Retrouver et cocher"
          titre="Tapez trois lettres, cochez « Possédé »"
          apercu={<ListeApercu />}
        >
          <p>
            Tapez « x-wing » ou « 7140 » : la liste filtre les {CHIFFRES.sets} sets pendant la frappe. Essayez ici, l'extrait
            contient de vrais sets du catalogue.
          </p>
          <p>
            Chaque set a un seul statut : Possédé, Manquant ou Wishlist. Il est écrit en toutes lettres, pas seulement codé
            par une couleur, et il est toujours là quand vous rouvrez l'app.
          </p>
        </Bloc>

        <Bloc
          id="fiche"
          surtitre="Lire une fiche"
          titre="Chaque donnée dit d'où elle vient"
          apercu={<SourcesApercu />}
          inverse
        >
          <p>
            Sur la fiche du 75355, passez sur « Pièces » : la source s'affiche, Rebrickable. En bas de fiche, la rubrique
            Documentation renvoie vers les pages d'origine.
          </p>
          <p>
            Sa gamme et son prix de lancement n'ont pas de source publique dans la base : ils portent le badge{' '}
            <BadgeAVerifier />, écrit en toutes lettres et lu par les lecteurs d'écran. Vous savez à quoi vous fier avant
            d'acheter ou de revendre.
          </p>
        </Bloc>

        <Bloc
          surtitre="Estimer et chercher"
          titre="La cote et les annonces sans changer d'onglet dix fois"
          apercu={<CoteApercu />}
        >
          <p>
            Le prix de lancement s'affiche en euros. La fourchette d'occasion porte sa date de relevé, et la mention
            « ancienne » au-delà de 365 jours. S'il n'en existe pas de sourcée, la fiche écrit « à vérifier » au lieu
            d'inventer un montant.
          </p>
          <p>
            Un bouton par site ouvre la recherche du set sur eBay, Leboncoin, Vinted ou BrickLink. Pas d'aspiration de
            prix : vous voyez les annonces vous-même, sur le site d'origine.
          </p>
        </Bloc>

        <Bloc
          surtitre="Garder le contexte"
          titre="Où, à qui, combien : vos notes restent chez vous"
          apercu={<NotesApercu />}
          inverse
        >
          <p>
            Pour chaque set, notez le lieu de trouvaille, le vendeur, le prix payé, le contexte et vos commentaires (jusqu'à
            2 000 caractères par champ).
          </p>
          <p>
            Si vous repassez un set en « Manquant », ces notes sont conservées. Elles ne quittent jamais votre appareil.
          </p>
        </Bloc>
      </Conteneur>
    </section>
  );
}

const COMPARATIF = [
  ['Catalogue LEGO Star Wars prêt à l’emploi', 'À saisir à la main', `${CHIFFRES.sets} sets importés`],
  ['Source de chaque donnée', 'Rarement notée', 'Indiquée pour chaque champ'],
  ['Donnée douteuse signalée', 'Non', 'Badge « à vérifier »'],
  ['Recherche sur 4 sites d’annonces', 'Copier-coller du numéro', 'Un bouton par site'],
  ['Où sont vos données', 'Dans le fichier', 'Sur votre appareil, sans compte'],
];

function Confiance() {
  return (
    <section id="confiance" data-name="confiance" className="trait border-y bg-carte py-16 sm:py-24">
      <Conteneur>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Où vont vos données ?</h2>
            <p className="texte-doux mt-4 text-lg leading-relaxed">
              Nulle part. CollecTrack enregistre votre collection dans votre navigateur et n'a pas de serveur.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                ['Aucun compte', "Pas d'adresse e-mail, pas de mot de passe. Vous ouvrez l'app, vous choisissez LEGO Star Wars, c'est parti."],
                ['Une base locale', 'Vos sets, statuts et notes sont dans une base SQLite enregistrée sur votre appareil. Elle tient après un rechargement.'],
                ['Lisible sans la couleur', 'Statuts et badges portent toujours un texte. Les boutons font au moins 44 pixels de haut.'],
              ].map(([titre, texte]) => (
                <li key={titre} className="flex gap-3">
                  <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full bg-bleu" aria-hidden="true" />
                  <p>
                    <strong className="font-titre">{titre}.</strong> <span className="texte-doux">{texte}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold">CollecTrack ou un tableur maison ?</h3>
            <div className="trait mt-4 overflow-x-auto rounded-2xl border">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <thead className="bg-papier font-titre">
                  <tr>
                    <th scope="col" className="px-4 py-3">Critère</th>
                    <th scope="col" className="px-4 py-3">Tableur maison</th>
                    <th scope="col" className="px-4 py-3 text-bleu">CollecTrack</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARATIF.map(([critere, tableur, ct]) => (
                    <tr key={critere} className="trait border-t">
                      <th scope="row" className="px-4 py-3 font-medium">{critere}</th>
                      <td className="texte-doux px-4 py-3">{tableur}</td>
                      <td className="px-4 py-3 font-medium">{ct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="texte-doux mt-3 text-sm">
              Le tableur reste plus souple pour des colonnes sur mesure. CollecTrack vise un seul usage : savoir ce que vous
              avez et à quelles données vous fier.
            </p>
          </div>
        </div>
      </Conteneur>
    </section>
  );
}

function Bientot() {
  const items = [
    {
      titre: 'Carte manuelle pour les sets introuvables',
      etat: 'En cours de vérification',
      texte:
        "Créer la fiche d'un set absent du catalogue (prototype, édition limitée, nom propre à un pays). L'IA proposera des champs, tous marqués « proposé par l'IA, à vérifier ».",
    },
    {
      titre: 'Partager sa collection par fichier',
      etat: 'Prochaine étape',
      texte:
        "Exporter la liste de vos sets et de leurs statuts, sans vos notes privées, et partir de la collection d'un ami pour remplir votre wishlist.",
    },
    {
      titre: "D'autres collections",
      etat: 'Pas encore de base',
      texte:
        "Synthétiseurs, calculatrices, consoles et ordinateurs apparaissent déjà à l'ouverture, grisés : leur catalogue n'est pas encore disponible.",
    },
  ];
  return (
    <section id="bientot" data-name="bientot" className="py-16 sm:py-24">
      <Conteneur>
        <h2 className="text-3xl font-bold sm:text-4xl">Ce qui arrive ensuite</h2>
        <p className="texte-doux mt-3 max-w-2xl text-lg">Pas encore disponible dans l'app. On vous le dit franchement.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <article key={i.titre} className="trait rounded-2xl border border-dashed bg-carte p-6">
              <p className="voile-ambre inline-block rounded-md px-2 py-0.5 text-xs font-medium text-ambre">{i.etat}</p>
              <h3 className="mt-3 text-lg font-bold">{i.titre}</h3>
              <p className="texte-doux mt-2 text-sm leading-relaxed">{i.texte}</p>
            </article>
          ))}
        </div>
      </Conteneur>
    </section>
  );
}

const FAQ = [
  [
    "Qu'est-ce que CollecTrack ?",
    `CollecTrack est une application web de suivi de collection qui relie chaque donnée à sa source, pour les collectionneurs de LEGO Star Wars. Elle embarque ${CHIFFRES.sets} sets sortis de ${CHIFFRES.anneeMin} à ${CHIFFRES.anneeMax}.`,
  ],
  [
    'Faut-il créer un compte ?',
    'Non. CollecTrack fonctionne dans votre navigateur, sans compte et sans serveur. Votre collection est enregistrée sur votre appareil.',
  ],
  [
    "D'où viennent les données des sets ?",
    `Le catalogue vient de Rebrickable, relevé le ${CHIFFRES.dateReleve}. Chaque champ indique sa source, la fiche renvoie vers les pages d'origine, et un champ sans source porte le badge « à vérifier ».`,
  ],
  [
    "La cote d'un set est-elle fiable ?",
    "La fourchette d'occasion affiche sa date de relevé et sa source. Une cote de plus de 365 jours est marquée « ancienne ». Sans donnée sourcée, CollecTrack affiche « à vérifier » plutôt qu'un prix inventé.",
  ],
  [
    'Mes notes privées sont-elles partagées ?',
    "Non. Le lieu de trouvaille, le vendeur, le prix payé, le contexte et les commentaires restent sur votre appareil. CollecTrack n'a pas de serveur.",
  ],
  [
    'Existe-t-il une application mobile ?',
    "Pas encore. CollecTrack est aujourd'hui un prototype web qui s'ouvre dans le navigateur d'un ordinateur ou d'un téléphone.",
  ],
];

function Faq() {
  return (
    <section id="faq" data-name="faq" className="trait border-t bg-carte py-16 sm:py-24">
      <Conteneur className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Questions fréquentes</h2>
          <p className="texte-doux mt-3">Mis à jour le 3 décembre 2026.</p>
        </div>
        <div className="trait divide-y divide-encre/10 rounded-2xl border">
          {FAQ.map(([q, r]) => (
            <details key={q} className="group px-5 py-4">
              <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 font-titre text-lg font-medium">
                {q}
                <span className="text-2xl leading-none text-bleu transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="texte-doux mt-3 leading-relaxed">{r}</p>
            </details>
          ))}
        </div>
      </Conteneur>
    </section>
  );
}

function AppelAction() {
  return (
    <section id="cta" data-name="cta" className="py-16 sm:py-24">
      <Conteneur>
        <div className="relative overflow-hidden rounded-3xl bg-bleu px-6 py-14 text-carte sm:px-12">
          <MotifTenons className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-60 md:block" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Ouvrez vos {CHIFFRES.sets} sets et cochez le premier.</h2>
            <p className="mt-4 text-lg">
              Trois écrans entre l'ouverture et votre première fiche. Pas de compte, pas d'installation.
            </p>
            <div className="mt-8">
              {LIEN_APP ? (
                <BoutonApp>Essayer CollecTrack</BoutonApp>
              ) : (
                <p className="inline-flex min-h-11 items-center rounded-lg bg-carte px-5 font-titre text-lg font-bold text-encre">
                  Lien de la démo publié très bientôt
                </p>
              )}
            </div>
          </div>
        </div>
      </Conteneur>
    </section>
  );
}

function PiedDePage() {
  return (
    <footer id="footer" data-name="footer" className="bg-encre py-12 text-papier">
      <Conteneur className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-titre text-lg font-bold">
            <Logo />
            CollecTrack
          </p>
          <p className="mt-3 max-w-sm text-sm opacity-85">
            Suivre sa collection LEGO Star Wars, chaque donnée reliée à sa source. Prototype web, données sur votre appareil.
          </p>
        </div>
        <nav aria-label="Pied de page" className="text-sm">
          <p className="font-titre font-bold">La page</p>
          <ul className="mt-3 space-y-2 opacity-85">
            <li><a href="#fonctionnalites" className="hover:underline">Fonctionnalités</a></li>
            <li><a href="#confiance" className="hover:underline">Vos données</a></li>
            <li><a href="#bientot" className="hover:underline">Ce qui arrive</a></li>
            <li><a href="#faq" className="hover:underline">Questions fréquentes</a></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-titre font-bold">Sources</p>
          <p className="mt-3 opacity-85">
            Catalogue : <a href="https://rebrickable.com" className="underline">Rebrickable</a>, relevé du {CHIFFRES.dateReleve}.
          </p>
        </div>
      </Conteneur>
      <Conteneur>
        <p className="mt-10 border-t border-papier/20 pt-6 text-xs opacity-75">
          LEGO est une marque du groupe LEGO. Star Wars est une marque de Lucasfilm Ltd. Ni l'un ni l'autre ne parraine ni
          n'approuve CollecTrack. © 2026 CollecTrack.
        </p>
      </Conteneur>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a href="#fonctionnalites" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-carte focus:p-2">
        Aller au contenu
      </a>
      <Entete />
      <main>
        <Hero />
        <Preuves />
        <Fonctionnalites />
        <Confiance />
        <Bientot />
        <Faq />
        <AppelAction />
      </main>
      <PiedDePage />
    </>
  );
}
