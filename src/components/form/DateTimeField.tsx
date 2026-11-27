import DateTimePicker from '@react-native-community/datetimepicker';
import type { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing, HIT_SLOP } from '@/theme';
import type { DateOnly, TimeOfDay } from '@/types';
import { parseDateOnly, parseTimeOfDay, toDateOnly, toTimeOfDay } from '@/utils/date';

import { Text } from '../ui/Text';
import { DateTimeTrigger } from './DateTimeTrigger';
import { FieldShell } from './FieldShell';

export interface DateTimeFieldProps {
  label: string;
  mode: 'date' | 'time';
  /** 'YYYY-MM-DD' en modo fecha, 'HH:mm' en modo hora. */
  value: DateOnly | TimeOfDay | null;
  onChange: (value: DateOnly | TimeOfDay | null) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  /** Permite dejar el campo vacío con la X. */
  clearable?: boolean;
}

/**
 * Campo de fecha u hora con el selector nativo.
 *
 * En Android el selector es un diálogo del sistema que se monta y se cierra
 * solo; en iOS es una vista que hay que envolver en un modal propio con sus
 * botones. Esa diferencia se resuelve aquí, una sola vez.
 *
 * En web lo sustituye `DateTimeField.web.tsx`.
 */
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
  const [isOpen, setIsOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Date>(() => toPickerDate(value, mode));

  const open = () => {
    setDraftDate(toPickerDate(value, mode));
    setIsOpen(true);
  };

  const commit = (date: Date) => {
    onChange(mode === 'date' ? toDateOnly(date) : toTimeOfDay(date));
  };

  const handleAndroidChange = (event: DateTimePickerEvent, date?: Date) => {
    setIsOpen(false);
    if (event.type === 'set' && date) commit(date);
  };

  return (
    <FieldShell label={label} hint={hint} error={error}>
      <DateTimeTrigger
        label={label}
        mode={mode}
        value={value}
        placeholder={placeholder}
        error={error}
        clearable={clearable}
        onPress={open}
        onClear={() => onChange(null)}
      />

      {isOpen && Platform.OS === 'android' ? (
        <DateTimePicker
          value={draftDate}
          mode={mode}
          onChange={handleAndroidChange}
          is24Hour
        />
      ) : null}

      {Platform.OS === 'ios' ? (
        <Modal visible={isOpen} transparent animationType="fade">
          <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
            {/* El Pressable interior detiene el toque para que no cierre el modal. */}
            <Pressable style={styles.sheet} onPress={() => undefined}>
              <View style={styles.sheetHeader}>
                <Pressable onPress={() => setIsOpen(false)} hitSlop={HIT_SLOP}>
                  <Text variant="body" tone="muted">
                    Cancelar
                  </Text>
                </Pressable>

                <Text variant="bodyStrong">{label}</Text>

                <Pressable
                  onPress={() => {
                    commit(draftDate);
                    setIsOpen(false);
                  }}
                  hitSlop={HIT_SLOP}
                >
                  <Text variant="bodyStrong" tone="accent">
                    Listo
                  </Text>
                </Pressable>
              </View>

              <DateTimePicker
                value={draftDate}
                mode={mode}
                display="spinner"
                themeVariant="dark"
                locale="es-ES"
                is24Hour
                onChange={(_event, date) => {
                  if (date) setDraftDate(date);
                }}
              />
            </Pressable>
          </Pressable>
        </Modal>
      ) : null}
    </FieldShell>
  );
}

/** Valor inicial del selector: el actual del campo, o ahora mismo. */
function toPickerDate(value: string | null, mode: 'date' | 'time'): Date {
  if (!value) return new Date();

  if (mode === 'date') {
    return parseDateOnly(value) ?? new Date();
  }

  const parsed = parseTimeOfDay(value);
  const date = new Date();
  if (parsed) date.setHours(parsed.hours, parsed.minutes, 0, 0);
  return date;
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    paddingBottom: spacing.xxxl,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
});
