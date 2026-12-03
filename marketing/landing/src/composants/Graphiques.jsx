import { LIEN_APP } from '../config.js';

export function Logo({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#2563EB" />
      <circle cx="11" cy="11" r="4" fill="#F8FAFC" />
      <circle cx="21" cy="11" r="4" fill="#F8FAFC" />
      <circle cx="11" cy="21" r="4" fill="#F8FAFC" />
      <circle cx="21" cy="21" r="4" fill="#EA580C" />
    </svg>
  );
}

// Grille de tenons vue de dessus : un tenon orange sur quarante, comme un set qu'on vient de cocher.
export function MotifTenons({ className = '' }) {
  const colonnes = 10;
  const lignes = 6;
  const tenons = [];
  for (let l = 0; l < lignes; l++) {
    for (let c = 0; c < colonnes; c++) {
      const coche = (l === 2 && c === 7) || (l === 4 && c === 2);
      tenons.push(
        <g key={`${l}-${c}`}>
          <circle cx={20 + c * 40} cy={20 + l * 40} r="13" fill={coche ? '#EA580C' : '#2563EB'} opacity={coche ? 1 : 0.1} />
          <circle cx={20 + c * 40} cy={20 + l * 40} r="7" fill="#FFFFFF" opacity={coche ? 0.35 : 0} />
        </g>,
      );
    }
  }
  return (
    <svg viewBox="0 0 400 240" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {tenons}
    </svg>
  );
}

// Silhouette schématique d'un vaisseau à ailes en X, dessinée en briques : sert de « photo » dans les aperçus.
export function VignetteSet({ className = '' }) {
  return (
    <svg viewBox="0 0 160 100" className={className} role="img" aria-label="Schéma d'un vaisseau en briques">
      <rect width="160" height="100" fill="#F8FAFC" />
      <rect x="30" y="44" width="100" height="12" rx="2" fill="#1E293B" />
      <rect x="118" y="46" width="22" height="8" rx="2" fill="#2563EB" />
      <rect x="60" y="38" width="22" height="24" rx="2" fill="#2563EB" />
      <rect x="64" y="41" width="14" height="6" rx="1" fill="#F8FAFC" />
      <rect x="40" y="14" width="44" height="7" rx="2" transform="rotate(28 62 17)" fill="#1E293B" />
      <rect x="40" y="79" width="44" height="7" rx="2" transform="rotate(-28 62 82)" fill="#1E293B" />
      <rect x="24" y="20" width="8" height="6" rx="1" fill="#EA580C" />
      <rect x="24" y="74" width="8" height="6" rx="1" fill="#EA580C" />
      <circle cx="96" cy="50" r="2.5" fill="#F8FAFC" />
      <circle cx="106" cy="50" r="2.5" fill="#F8FAFC" />
    </svg>
  );
}

export function BadgeAVerifier({ texte = 'à vérifier' }) {
  return (
    <span className="voile-ambre inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-ambre">
      <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
        <circle cx="6" cy="6" r="5" fill="none" stroke="#8A4B00" strokeWidth="1.5" />
        <rect x="5.25" y="3" width="1.5" height="4" fill="#8A4B00" />
        <rect x="5.25" y="8" width="1.5" height="1.5" fill="#8A4B00" />
      </svg>
      {texte}
    </span>
  );
}

// Texte blanc sur orange : 19 px gras minimum pour rester lisible (texte large, contraste 3:1).
export function BoutonApp({ children = 'Essayer CollecTrack', className = '', variante = 'plein', petit = false }) {
  const taille = petit ? 'min-h-10 px-4 py-2 text-[1.2rem]' : 'min-h-11 px-5 py-2.5 text-[1.2rem]';
  const base = `inline-flex items-center justify-center rounded-lg font-titre font-bold transition duration-150 hover:-translate-y-0.5 active:translate-y-0 ${taille}`;
  const styles =
    variante === 'plein'
      ? 'bg-orange text-carte shadow-[0_3px_0_#1E293B] hover:shadow-[0_5px_0_#1E293B]'
      : 'trait border-2 bg-carte text-encre hover:border-encre';
  return (
    <a href={LIEN_APP || '#cta'} className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  );
}
