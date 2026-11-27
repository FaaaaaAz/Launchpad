/**
 * Punto de entrada de Launchpad.
 *
 * Es el de Expo Router con un paso previo: en web, `launchUrl` tiene que leer
 * la URL de llegada (la vuelta de Google, el enlace de un correo) antes de que
 * el router la interprete como una pantalla. El orden de estos dos imports es
 * el que lo garantiza. Ver `src/features/auth/launchUrl.web.ts`.
 *
 * En el teléfono el primer import no hace nada al cargarse.
 */
import './src/features/auth/launchUrl';
import 'expo-router/entry';
