import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme/colors';

type Props = {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

// A big selectable button for a day or a time.
export default function Chip({ label, selected = false, disabled = false, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        disabled && styles.disabled,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.text, selected && styles.textSelected, disabled && styles.textDisabled]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  disabled: { backgroundColor: colors.background },
  text: { fontSize: 17, fontWeight: '600', color: colors.text },
  textSelected: { color: '#FFFFFF', fontWeight: '700' },
  textDisabled: { color: '#B5AEA6', textDecorationLine: 'line-through' },
});
