export function estHttps(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    // URL mal formée : simplement refusée, l'écran affiche « à vérifier ».
    return false;
  }
}
