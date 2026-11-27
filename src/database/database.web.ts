import type { SQLiteDatabase } from 'expo-sqlite';

import { AppError } from '@/utils/errors';

import type * as NativeDatabase from './database';

/**
 * Persistencia local en la versión web (PWA).
 *
 * Metro elige este archivo en lugar de `database.ts` al compilar para web, así
 * que `expo-sqlite` no llega nunca al bundle del navegador. En web SQLite
 * necesita WebAssembly y cabeceras COOP/COEP en el hosting, y no hay nada que
 * justifique ese coste:
 *
 *   - Los datos del usuario viven en Supabase, igual que en el teléfono.
 *   - Las preferencias van a `localStorage` (`settingsRepository.web.ts`).
 *   - No existen datos anteriores a las cuentas que importar: la web nació
 *     con ellas.
 *
 * Por eso aquí no hay base que abrir. `getDatabase` lanza en vez de devolver
 * algo falso: si algún código llegara a pedir SQLite en web, debe fallar de
 * forma visible y no escribir en el vacío.
 */

export const DATABASE_NAME = 'launchpad.db';

export async function getDatabase(): Promise<SQLiteDatabase> {
  throw new AppError('La base de datos local no existe en la versión web.', 'no_local_database');
}

/** No hay nada que preparar: el arranque sigue de inmediato. */
export async function prepareLocalDatabase(): Promise<void> {}

export async function closeDatabase(): Promise<void> {}

/** Sin base local no hay residuo que limpiar. */
export async function clearLocalData(): Promise<void> {}

/*
 * Garantiza que este archivo exporta lo mismo que `database.ts` y con la misma
 * forma. TypeScript solo resuelve la versión nativa al importar, así que sin
 * esto una función nueva allí compilaría y faltaría aquí sin que nadie avisara.
 */
void ({
  DATABASE_NAME,
  getDatabase,
  prepareLocalDatabase,
  closeDatabase,
  clearLocalData,
} satisfies typeof NativeDatabase);
