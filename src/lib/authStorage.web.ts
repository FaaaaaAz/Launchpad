/**
 * Dónde guarda Supabase la sesión en la versión web: `localStorage`.
 *
 * Es lo que supabase-js usaría por su cuenta en un navegador; se declara
 * explícito para que este archivo y `authStorage.ts` digan lo mismo en los dos
 * lados, y para que `expo-sqlite/kv-store` no entre en el bundle web.
 *
 * Ojo en iPhone: una PWA añadida a la pantalla de inicio tiene su PROPIO
 * almacenamiento, separado del de Safari. Iniciar sesión en Safari no deja la
 * sesión abierta en la PWA, ni al revés.
 */
export const authStorage: Storage | undefined =
  typeof localStorage === 'undefined' ? undefined : localStorage;
