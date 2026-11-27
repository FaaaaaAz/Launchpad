import { AppError } from '@/utils/errors';

import type * as NativeNotifications from './notifications';
import type { NotificationContent, PermissionState } from './notifications';

export type { NotificationContent, PermissionState } from './notifications';

/**
 * Notificaciones en la versión web: no hay.
 *
 * Un navegador no puede programar una notificación para dentro de tres días:
 * con la página cerrada no corre nada que la dispare. Lo que existe es Web
 * Push, que exige un servidor que la envíe y, en iPhone, iOS 16.4 o posterior
 * con la app añadida a la pantalla de inicio.
 *
 * Así que aquí se declara la ausencia con claridad (`notificationsSupported`)
 * y la interfaz deja de ofrecer recordatorios. Las funciones existen para
 * cumplir el mismo contrato que `notifications.ts`; las que solo consultan o
 * cancelan no hacen nada, y la que programaría lanza, porque llegar a ella
 * significaría que alguien prometió un aviso que nunca va a sonar.
 *
 * Los recordatorios ya guardados en la cuenta (creados desde el teléfono) no
 * se tocan: `reminderService` los deja como están.
 */

export const REMINDERS_CHANNEL_ID = 'launchpad-reminders';

export const notificationsSupported = false;

export async function prepareNotifications(): Promise<void> {}

export async function getPermissionState(): Promise<PermissionState> {
  return 'unsupported';
}

export async function ensurePermission(): Promise<PermissionState> {
  return 'unsupported';
}

function unavailable(): never {
  throw new AppError(
    'Los recordatorios no están disponibles en la versión web.',
    'notifications_unsupported',
  );
}

export async function scheduleAt(_date: Date, _content: NotificationContent): Promise<string> {
  return unavailable();
}

export async function scheduleInSeconds(
  _seconds: number,
  _content: NotificationContent,
): Promise<string> {
  return unavailable();
}

/** El identificador pertenece a otro dispositivo: aquí no hay nada que cancelar. */
export async function cancel(_notificationId: string): Promise<void> {}

export async function cancelAll(): Promise<void> {}

export async function getScheduledCount(): Promise<number> {
  return 0;
}

// Mismo contrato que la versión nativa. Ver `database/database.web.ts`.
void ({
  REMINDERS_CHANNEL_ID,
  notificationsSupported,
  prepareNotifications,
  getPermissionState,
  ensurePermission,
  scheduleAt,
  scheduleInSeconds,
  cancel,
  cancelAll,
  getScheduledCount,
} satisfies typeof NativeNotifications);
