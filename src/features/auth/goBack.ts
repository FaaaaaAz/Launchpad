import { router } from 'expo-router';
import type { Href } from 'expo-router';

/**
 * Volver a la pantalla anterior, con un destino de reserva.
 *
 * En web se puede llegar a cualquier pantalla recargando o con un enlace, y
 * entonces no hay historial: `router.back()` no haría nada y el botón parecería
 * roto.
 */
export function goBackOr(fallback: Href): void {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}
