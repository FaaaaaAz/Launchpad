import { AppError } from '@/utils/errors';

import type * as NativeImageStorage from './imageStorage';
import type { ImageStorage } from './imageStorage';

export type { ImageStorage } from './imageStorage';

/**
 * Imágenes de actividades en la versión web.
 *
 * En el teléfono la foto se copia al directorio de la app y se guarda su clave
 * relativa (`activity-images/<id>.jpg`). En web no hay ese directorio, y una
 * clave así apunta a un archivo que vive en otro dispositivo: no hay forma de
 * mostrarla.
 *
 * Hasta que las fotos se suban a Supabase Storage (con lo que las claves serán
 * rutas del bucket, válidas en cualquier dispositivo), la web:
 *
 *   - no ofrece elegir foto (`canPersist: false`),
 *   - muestra la ilustración de PAD donde la foto no se puede resolver,
 *   - nunca borra nada: la clave pertenece al teléfono que la creó.
 */
export const webImageStorage: ImageStorage = {
  canPersist: false,

  async persist(_sourceUri: string): Promise<string> {
    throw new AppError('Las fotos todavía no se pueden guardar desde la web.', 'images_unsupported');
  },

  resolve(key: string | null): string | null {
    if (!key) return null;
    // Una URL ya absoluta (el futuro bucket) se puede mostrar tal cual.
    return key.startsWith('http') ? key : null;
  },

  async remove(_key: string | null): Promise<void> {},
};

/** Se exporta con los mismos nombres que la versión nativa. */
export const localImageStorage = webImageStorage;
export const imageStorage: ImageStorage = webImageStorage;

// Mismo contrato que la versión nativa. Ver `database/database.web.ts`.
void ({ localImageStorage, imageStorage } satisfies typeof NativeImageStorage);
