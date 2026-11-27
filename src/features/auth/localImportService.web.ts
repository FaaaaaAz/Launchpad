import type * as NativeImport from './localImportService';
import type { ImportReport, LocalDataSummary } from './localImportService';

export type { ImportReport, LocalDataSummary } from './localImportService';

/**
 * Importación de datos previos, versión web.
 *
 * La versión web nació con cuentas: no hay ningún SQLite de la época sin
 * cuentas del que subir nada. Responder «no hay datos» hace que
 * `LocalImportGate` lo registre y se aparte en el primer arranque, sin
 * pantalla intermedia.
 */

export async function summarizeLocalData(): Promise<LocalDataSummary> {
  return { tasks: 0, activities: 0, financeEntries: 0, total: 0 };
}

export async function importLocalData(): Promise<ImportReport> {
  return {
    categories: 0,
    activities: 0,
    activityEvents: 0,
    payments: 0,
    tasks: 0,
    financeEntries: 0,
    reminders: 0,
    skipped: 0,
  };
}

// Mismo contrato que la versión nativa. Ver `database/database.web.ts`.
void ({ summarizeLocalData, importLocalData } satisfies typeof NativeImport);
