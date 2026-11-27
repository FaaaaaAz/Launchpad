import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, spacing, HIT_SLOP } from '@/theme';
import { formatDateLong } from '@/utils/date';

import { PressableScale } from '../ui/PressableScale';
import { Text } from '../ui/Text';

export interface DateTimeTriggerProps {
  label: string;
  mode: 'date' | 'time';
  /** 'YYYY-MM-DD' en modo fecha, 'HH:mm' en modo hora. */
  value: string | null;
  placeholder?: string;
  error?: string;
  clearable: boolean;
  onPress?: () => void;
  onClear: () => void;
  /**
   * Se dibuja encima del control y lo cubre entero. En web es el `<input>`
   * nativo, invisible, que recibe el toque y abre el selector del sistema.
   */
  overlay?: ReactNode;
}

/**
 * Lo que se ve de un campo de fecha u hora: el valor, su icono y la X para
 * vaciarlo.
 *
 * Es común a `DateTimeField.tsx` (teléfono) y `DateTimeField.web.tsx`; cada uno
 * pone encima su forma de abrir el selector.
 */
export function DateTimeTrigger({
  label,
  mode,
  value,
  placeholder,
  error,
  clearable,
  onPress,
  onClear,
  overlay,
}: DateTimeTriggerProps) {
  const displayValue = formatDateTimeValue(value, mode);

  return (
    <View style={styles.row}>
      <PressableScale
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${displayValue ?? 'sin definir'}`}
        style={[styles.control, Boolean(error) && styles.errored]}
      >
        <Ionicons
          name={mode === 'date' ? 'calendar-outline' : 'time-outline'}
          size={17}
          color={colors.textMuted}
        />
        <Text variant="body" tone={displayValue ? 'primary' : 'disabled'}>
          {displayValue ?? placeholder ?? (mode === 'date' ? 'Elegir fecha' : 'Elegir hora')}
        </Text>

        {overlay}
      </PressableScale>

      {clearable && value ? (
        <Pressable
          onPress={onClear}
          hitSlop={HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel={`Quitar ${label}`}
          style={styles.clear}
        >
          <Ionicons name="close-circle" size={20} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function formatDateTimeValue(value: string | null, mode: 'date' | 'time'): string | null {
  if (!value) return null;
  return mode === 'date' ? formatDateLong(value) : value;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  control: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg - 2,
    minHeight: 48,
  },
  errored: {
    borderColor: colors.danger,
  },
  clear: {
    padding: spacing.xs,
  },
});
