import * as Linking from 'expo-linking';

/**
 * URL con la que se abrió la app, si llegó por un enlace.
 *
 * En el teléfono es el deep link (`launchpad://auth/...`) que la despertó.
 * En web la sustituye `launchUrl.web.ts`, que tiene que capturarla antes de
 * que arranque Expo Router.
 */
export function getLaunchUrl(): Promise<string | null> {
  return Linking.getInitialURL();
}
