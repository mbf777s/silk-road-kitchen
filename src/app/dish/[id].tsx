import { router, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { menu } from '@/data/menu';
import { formatUZS } from '@/models/menu-item';
import { colors, radius } from '@/theme/colors';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = menu.find((m) => m.id === id);
  const goBack = () => (router.canGoBack() ? router.back() : router.navigate('/menu'));

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to menu"
          onPress={goBack}
          style={({ pressed }) => [styles.back, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>

        {!item ? (
          <Text style={styles.description}>This dish is not on the menu.</Text>
        ) : (
          <>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.image}
              resizeMode="cover"
              accessibilityLabel={item.name}
            />
            <View style={styles.info}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.name} accessibilityRole="header">
                {item.name}
              </Text>
              <View style={styles.row}>
                <Text style={styles.price}>{formatUZS(item.price)}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.prepTimeMin} min to cook</Text>
                </View>
              </View>
              <Text style={styles.description}>{item.description}</Text>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 20 },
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
  backText: { fontSize: 18, fontWeight: '700', color: colors.primary },
  image: { width: '100%', height: 280, borderRadius: radius },
  info: { gap: 8 },
  category: { fontSize: 16, fontWeight: '700', color: colors.accent },
  name: { fontSize: 28, fontWeight: '800', color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  price: { fontSize: 22, fontWeight: '800', color: colors.primary },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: { fontSize: 16, fontWeight: '700', color: colors.accent },
  description: { fontSize: 17, lineHeight: 25, color: colors.text },
});
