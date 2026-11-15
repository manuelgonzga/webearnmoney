/**
 * Comentarios de YouTube que se muestran en la cinta de la home. Solo guardamos el ID
 * del comentario y el del vídeo: el texto y el nombre se piden a la API de YouTube, así
 * que si alguien borra su comentario en YouTube desaparece de aquí automáticamente. El
 * vídeo sirve para que cada comentario enlace al artículo de ese vídeo.
 *
 * Para añadir uno: en YouTube, clic en la fecha del comentario; en la URL que se abre,
 * `lc=` es el ID del comentario y `v=` el del vídeo. Para quitarlo: bórralo de la lista
 * (o ponlo en `hiddenComments.ts`).
 *
 * Criterio de selección: solo comentarios positivos y sobre el canal/contenido; sin
 * preguntas, sin quejas, sin datos personales sensibles y sin cifras de ingresos. Si se
 * añaden más, revisar cómo queda su traducción al inglés (los nombres de plataformas
 * como "micro1" pueden traducirse mal).
 */
export interface TestimonialRef {
  /** ID del comentario (el valor de `lc=`). */
  id: string;
  /** ID del vídeo donde está (el valor de `v=`). */
  videoId: string;
}

export const TESTIMONIALS: TestimonialRef[] = [
  { id: 'UgwP1xJweTVp4rHrCI54AaABAg', videoId: 'ZAiXNDq5zHY' },
  { id: 'UgyyUkqIovrjZB1Hf8J4AaABAg', videoId: 'zqXmi5i3BWo' },
  { id: 'UgxXFJYQtb1sojK507d4AaABAg', videoId: 'DZQDmm_nxxY' },
  { id: 'Ugy8dLom4YR_WHNBoaJ4AaABAg', videoId: 'p9AnTSzeamw' },
  { id: 'Ugy0A75iIgPKIerHKWR4AaABAg', videoId: 'eemXcVwHm5k' },
  { id: 'UgxEKKD-KAOAJeuz1cV4AaABAg', videoId: 'IrjyHW1lXuo' },
  { id: 'UgzzkEBwmKRwZ0i5UNR4AaABAg', videoId: 'IrjyHW1lXuo' },
  { id: 'UgwnnRnzt10QfPhWYrl4AaABAg', videoId: '5vHuYz6wZ3g' },
  { id: 'UgxO_q8rij-6KhsyB8N4AaABAg', videoId: '-JvDhuJisLI' },
  { id: 'UgyVEL8LXMO0kSe4su14AaABAg', videoId: 'ufcqYCIwjZo' },
  { id: 'Ugz3gIbxC83F7iZeBad4AaABAg', videoId: 'IrjyHW1lXuo' },
];

/**
 * Comentarios que NO se muestran en la versión en inglés porque la traducción
 * automática los deforma (p. ej. traduce el nombre de la plataforma "micro1" como
 * "microcomputer science" y cambia lo que dijo la persona). En español sí salen.
 */
export const EN_EXCLUDED_COMMENT_IDS: string[] = ['UgzzkEBwmKRwZ0i5UNR4AaABAg'];
