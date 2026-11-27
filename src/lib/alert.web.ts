import type { AlertButton } from 'react-native';

import type * as NativeAlert from './alert';

/**
 * `Alert.alert` para la versión web, sobre `window.confirm` y `window.alert`.
 *
 * El navegador solo sabe hacer dos diálogos: uno con «Aceptar» y otro con
 * «Aceptar / Cancelar». Se elige según los botones pedidos:
 *
 *   sin botones, o uno solo         -> alert(), y se ejecuta ese botón
 *   una acción + «cancelar»         -> confirm(): Aceptar ejecuta la acción
 *
 * Los textos de los botones se pierden (el navegador pone los suyos), así que
 * el título tiene que bastar para saber qué se acepta: «Eliminar tarea»,
 * «Cerrar sesión». En el iPhone ambos se ven como una alerta nativa de iOS.
 *
 * Con dos o más acciones además de cancelar no hay equivalente; hoy no existe
 * ningún caso así en la app, y si aparece se avisa en consola.
 */
function alert(title: string, message?: string, buttons?: AlertButton[]): void {
  const text = message ? `${title}\n\n${message}` : title;

  const cancel = buttons?.find((button) => button.style === 'cancel');
  const actions = (buttons ?? []).filter((button) => button !== cancel);

  if (actions.length === 0) {
    window.alert(text);
    cancel?.onPress?.();
    return;
  }

  if (!cancel && actions.length === 1) {
    window.alert(text);
    actions[0]?.onPress?.();
    return;
  }

  if (actions.length > 1) {
    console.warn(
      '[Launchpad] Alert con varias acciones en web: solo se ofrece la primera.',
      title,
    );
  }

  if (window.confirm(text)) {
    actions[0]?.onPress?.();
  } else {
    cancel?.onPress?.();
  }
}

export const Alert = { alert };

// Cubre la parte del contrato nativo que usa la app. Ver `database/database.web.ts`.
void (Alert satisfies Pick<typeof NativeAlert.Alert, 'alert'>);
