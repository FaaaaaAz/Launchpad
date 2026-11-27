import type { SettingsRepository } from '../types';

/**
 * Preferencias del dispositivo en la versión web, sobre `localStorage`.
 *
 * Mismo contrato que la tabla `settings` de SQLite: lo que se guarda aquí
 * pertenece a este navegador (o a esta PWA instalada), no a la cuenta.
 *
 * Cada clave lleva un prefijo para que, si algún día otra app comparte el
 * dominio, `getAll` no recoja valores ajenos.
 *
 * El nombre conserva `sqlite` para que `sqlite/index.ts` lo importe sin saber
 * en qué plataforma está: Metro sustituye el archivo, no el import.
 */
const PREFIX = 'launchpad.settings.';

/**
 * `localStorage` puede no existir (render en servidor) o lanzar al usarse
 * (Safari en modo privado con el almacenamiento bloqueado). En ambos casos se
 * comporta como un almacén vacío: perder una preferencia es preferible a que
 * la app no arranque.
 */
function storage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export const sqliteSettingsRepository: SettingsRepository = {
  async getAll(): Promise<Record<string, string>> {
    const store = storage();
    if (!store) return {};

    const entries: Record<string, string> = {};
    for (let index = 0; index < store.length; index += 1) {
      const fullKey = store.key(index);
      if (!fullKey?.startsWith(PREFIX)) continue;

      const value = store.getItem(fullKey);
      if (value !== null) entries[fullKey.slice(PREFIX.length)] = value;
    }
    return entries;
  },

  async get(key: string): Promise<string | null> {
    return storage()?.getItem(PREFIX + key) ?? null;
  },

  async set(key: string, value: string): Promise<void> {
    try {
      storage()?.setItem(PREFIX + key, value);
    } catch (error) {
      // Cuota llena o almacenamiento bloqueado.
      console.warn('[Launchpad] No se pudo guardar la preferencia:', key, error);
    }
  },

  async remove(key: string): Promise<void> {
    storage()?.removeItem(PREFIX + key);
  },
};
