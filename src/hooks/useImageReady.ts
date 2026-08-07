'use client';

import { useCallback, useState } from 'react';

/**
 * Estado de carga de una imagen, a prueba de la carrera con la hidratación.
 *
 * Fiarse solo de `onLoad` no funciona en páginas prerenderizadas: el navegador
 * empieza a descargar la imagen al parsear el HTML y muy a menudo la termina
 * antes de que React hidrate y enganche el handler. Ese evento no se repite, así
 * que `loaded` se quedaba en false para siempre y el icono, con `opacity-0`,
 * quedaba invisible sobre su propio placeholder.
 *
 * El callback ref se ejecuta en cuanto React tiene el nodo, así que pregunta
 * directamente si la imagen ya está lista en lugar de esperar un evento pasado.
 * `naturalWidth > 0` distingue "cargada" de "falló": `complete` también se pone
 * a true cuando la carga da error.
 */
export function useImageReady() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const ref = useCallback((node: HTMLImageElement | null) => {
    if (!node || !node.complete) return;
    if (node.naturalWidth > 0) setLoaded(true);
    else setFailed(true);
  }, []);

  return {
    loaded,
    failed,
    /** Repartir sobre el <Image>; cubre tanto el caso normal como la carrera. */
    imgProps: {
      ref,
      onLoad: () => setLoaded(true),
      onError: () => setFailed(true),
    },
  };
}
