import { useCallback, useEffect, useRef } from 'react';

const MODAL_KEY = '__modal';

/**
 * Quand `active` passe à true, ajoute une entrée dans l'historique.
 * Le bouton retour retire cette entrée et appelle `onBack` : le panneau
 * se ferme au lieu de faire quitter le site.
 * La fonction retournée est à utiliser pour TOUTE fermeture (croix, Échap,
 * clic sur le fond), afin de garder l'historique cohérent.
 */
export function useHistoryBack(active: boolean, onBack: () => void) {
  const token = useRef<string | null>(null);
  const onBackRef = useRef(onBack);

  useEffect(() => {
    onBackRef.current = onBack;
  });

  useEffect(() => {
    if (!active) {
      token.current = null;
      return undefined;
    }

    // Une seule entrée par ouverture (évite le doublon du mode StrictMode)
    if (!token.current) {
      token.current = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      window.history.pushState(
        { ...window.history.state, [MODAL_KEY]: token.current },
        '',
      );
    }

    const handlePop = () => {
      const current = token.current;
      if (!current) return;
      // Notre entrée est toujours la courante : c'est une entrée plus récente
      // (ex. la lightbox) qui vient d'être retirée, on ne ferme rien ici.
      if (window.history.state?.[MODAL_KEY] === current) return;
      token.current = null;
      onBackRef.current();
    };

    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [active]);

  return useCallback(() => {
    if (token.current) window.history.back(); // déclenche popstate puis onBack
    else onBackRef.current();
  }, []);
}