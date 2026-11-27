/**
 * Diálogos del sistema.
 *
 * En el teléfono es exactamente el `Alert` de React Native. Existe como módulo
 * propio por la web: allí el `Alert` de react-native-web no hace NADA, así que
 * toda confirmación («¿Eliminar tarea?») se quedaría sin respuesta y el botón
 * parecería roto. `alert.web.ts` lo traduce a los diálogos del navegador.
 *
 * Regla: las pantallas importan `Alert` desde aquí, nunca desde
 * `react-native`.
 */
export { Alert } from 'react-native';
