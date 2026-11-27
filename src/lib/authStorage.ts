import AsyncStorage from 'expo-sqlite/kv-store';

/**
 * Dónde guarda Supabase la sesión en el teléfono.
 *
 * El almacén clave/valor de `expo-sqlite`, que expone la misma interfaz que
 * AsyncStorage.
 *
 * Se eligió en vez de agregar `@react-native-async-storage/async-storage`
 * porque `expo-sqlite` ya es una dependencia del proyecto: cero módulos
 * nativos nuevos y, por tanto, sigue funcionando en Expo Go.
 *
 * No se usa `expo-secure-store` porque su límite es de 2 KB por entrada y una
 * sesión de Supabase (JWT + refresh token) lo supera, lo que obligaría a
 * partirla en trozos. Es también lo que recomienda la documentación de
 * Supabase para Expo.
 *
 * En web lo sustituye `authStorage.web.ts`.
 */
export const authStorage = AsyncStorage;
