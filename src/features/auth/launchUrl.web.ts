import type * as NativeLaunchUrl from './launchUrl';
import { AUTH_CALLBACK_PATH, EMAIL_CONFIRM_PATH, PASSWORD_RESET_PATH } from './deepLinks';

/**
 * URL de llegada en la versión web.
 *
 * En web, volver de Google o abrir el enlace de un correo es CARGAR LA PÁGINA
 * en `https://<dominio>/auth/callback?code=...`. Esa ruta no es una pantalla,
 * así que si Expo Router llegara a leerla mostraría «ruta no encontrada»; y el
 * `?code=` se quedaría en la barra, de modo que recargar intentaría canjear
 * otra vez un código de un solo uso.
 *
 * Por eso este módulo se importa desde `index.ts`, ANTES que Expo Router: si la
 * URL es de autenticación, la guarda en memoria y deja la barra en `/`. El
 * router arranca ya en el inicio y `AuthProvider` recoge la URL guardada con
 * `getLaunchUrl()` para canjear el código.
 */

const AUTH_PATHS: readonly string[] = [AUTH_CALLBACK_PATH, PASSWORD_RESET_PATH, EMAIL_CONFIRM_PATH];

function captureAuthUrl(): string | null {
  if (typeof window === 'undefined') return null;

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!AUTH_PATHS.includes(path)) return null;

  const url = window.location.href;
  window.history.replaceState(null, '', '/');
  return url;
}

const launchUrl = captureAuthUrl();

export function getLaunchUrl(): Promise<string | null> {
  return Promise.resolve(launchUrl);
}

// Mismo contrato que la versión nativa. Ver `database/database.web.ts`.
void ({ getLaunchUrl } satisfies typeof NativeLaunchUrl);
