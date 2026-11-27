import type { CSSProperties } from 'react';

import type { DateOnly, TimeOfDay } from '@/types';

import type * as NativeDateTimeField from './DateTimeField';
import type { DateTimeFieldProps } from './DateTimeField';
import { DateTimeTrigger } from './DateTimeTrigger';
import { FieldShell } from './FieldShell';

export type { DateTimeFieldProps } from './DateTimeField';

/**
 * Campo de fecha u hora en la versión web.
 *
 * `@react-native-community/datetimepicker` no existe en web. En su lugar se usa
 * el `<input type="date">` / `<input type="time">` del navegador, que en el
 * iPhone abre la misma rueda nativa de iOS que la app.
 *
 * El input va INVISIBLE encima del control de siempre (`DateTimeTrigger`) y
 * recibe el toque. Se hace así, y no llamando a `input.showPicker()` desde un
 * botón, porque `showPicker` no existe en las versiones de Safari que aún
 * tiene que soportar el iPhone de pruebas; tocar el input directamente
 * funciona en todas.
 *
 * Además, el navegador entrega exactamente lo que guarda la app,
 * 'YYYY-MM-DD' y 'HH:mm', así que no hay nada que convertir.
 */

/** Cubre el control entero sin verse: solo está para recibir el toque. */
const OVERLAY_INPUT_STYLE: CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  margin: 0,
  padding: 0,
  border: 'none',
  opacity: 0,
  cursor: 'pointer',
  appearance: 'none',
  WebkitAppearance: 'none',
};

export function DateTimeField({
  label,
  mode,
  value,
  onChange,
  placeholder,
  hint,
  error,
  clearable = true,
}: DateTimeFieldProps) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <DateTimeTrigger
        label={label}
        mode={mode}
        value={value}
        placeholder={placeholder}
        error={error}
        clearable={clearable}
        onClear={() => onChange(null)}
        overlay={
          <input
            type={mode}
            aria-label={label}
            value={value ?? ''}
            // iOS deja vaciar el campo con «Restablecer»: llega como ''.
            onChange={(event) =>
              onChange((event.target.value || null) as DateOnly | TimeOfDay | null)
            }
            style={OVERLAY_INPUT_STYLE}
          />
        }
      />
    </FieldShell>
  );
}

// Mismo contrato que la versión nativa. Ver `database/database.web.ts`.
void ({ DateTimeField } satisfies typeof NativeDateTimeField);
