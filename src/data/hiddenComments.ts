/**
 * Lista de bloqueo: IDs de comentarios de YouTube que NO deben aparecer en la web
 * (ni en la sección de comentarios de los artículos ni en la cinta de la home).
 * Úsala para atender peticiones de retirada (plazo prometido en la política de
 * privacidad: 7 días) o para ocultar spam/ofensivos.
 *
 * Cómo conseguir el ID: en YouTube, clic en la fecha del comentario; en la URL
 * que se abre, el ID es el valor de `&lc=`. Después de editar este archivo hay
 * que desplegar.
 *
 * Ocultarlo aquí no lo borra de YouTube, solo de esta web.
 */
export const HIDDEN_COMMENT_IDS: string[] = [];

export const isHiddenComment = (id: string): boolean => HIDDEN_COMMENT_IDS.includes(id);
