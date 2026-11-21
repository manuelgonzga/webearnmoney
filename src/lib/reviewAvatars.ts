/**
 * Avatares que un visitante puede elegir al dejar su opinión (no se suben fotos). Cada uno
 * simboliza algo con lo que la persona se identifica; el significado se ve en el selector.
 * Solo se guarda la clave; el dibujo está en `ReviewAvatar.tsx`.
 * Este archivo no importa nada de servidor, así que sirve tanto en cliente como en servidor.
 */
export const AVATAR_KEYS = ['sprout', 'moon', 'sun', 'clover', 'flame', 'shield', 'compass', 'ant'] as const;

export type AvatarKey = (typeof AVATAR_KEYS)[number];

export function isAvatarKey(value: unknown): value is AvatarKey {
  return typeof value === 'string' && (AVATAR_KEYS as readonly string[]).includes(value);
}
