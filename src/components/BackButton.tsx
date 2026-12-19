import { Href, router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme/colors';

// "‹ Back": goes back, or to `fallback` when the screen was opened directly.
export default function BackButton({ fallback, label = 'Back' }: { fallback: Href; label?: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => (router.canGoBack() ? router.back() : router.navigate(fallback))}
      style={({ pressed }) => [styles.back, pressed && { opacity: 0.7 }]}
    >
      <Text style={styles.text}>‹ Back</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  back: {
    alignSelf: 'flex-start',
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    justifyContent: 'center',
  },
  text: { fontSize: 18, fontWeight: '700', color: colors.primary },
});
