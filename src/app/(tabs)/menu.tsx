import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DishCard from '@/components/DishCard';
import { useBooking } from '@/context/booking-context';
import { categories, menu } from '@/data/menu';
import { colors, radius, shadow } from '@/theme/colors';

export default function MenuScreen() {
  const { cart } = useBooking();
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, count > 0 && { paddingBottom: 104 }]}>
        <Text style={styles.title} accessibilityRole="header">
          Menu
        </Text>

        {categories.map((category) => (
          <View key={category} style={styles.group}>
            <Text style={styles.heading} accessibilityRole="header">
              {category}
            </Text>
            {menu
              .filter((item) => item.category === category)
              .map((item) => (
                <DishCard
                  key={item.id}
                  item={item}
                  onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
                />
              ))}
          </View>
        ))}
      </ScrollView>

      {count > 0 && (
        // Pinned above the tab bar, so the pre-order is always one tap away.
        <View style={styles.cartBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open pre-order, ${count} ${count === 1 ? 'dish' : 'dishes'}`}
            onPress={() => router.push('/preorder')}
            style={({ pressed }) => [styles.cartButton, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.cartText}>Pre-order ({count})</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 24 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  group: { gap: 12 },
  heading: { fontSize: 22, fontWeight: '800', color: colors.accent },
  cartBar: { position: 'absolute', left: 20, right: 20, bottom: 16 },
  cartButton: {
    minHeight: 56,
    borderRadius: radius,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    ...shadow,
  },
  cartText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
});
