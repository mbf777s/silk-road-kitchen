import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string; // what is counted, for screen readers: "Guests", "Wedding Plov"
};

// The "- 1 +" control used for guests and dish quantities.
export default function Stepper({ value, onChange, min = 0, max = 20, label }: Props) {
  return (
    <View style={styles.row}>
      <StepButton
        sign="−"
        accessibilityLabel={`Fewer: ${label}`}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <Text style={styles.value} accessibilityLabel={`${label}: ${value}`}>
        {value}
      </Text>
      <StepButton
        sign="+"
        accessibilityLabel={`More: ${label}`}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

function StepButton({
  sign,
  accessibilityLabel,
  disabled,
  onPress,
}: {
  sign: string;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }, disabled && { opacity: 0.35 }]}
    >
      <Text style={styles.sign}>{sign}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sign: { fontSize: 24, fontWeight: '700', color: colors.primary, lineHeight: 28 },
  value: { minWidth: 32, textAlign: 'center', fontSize: 20, fontWeight: '700', color: colors.text },
});
