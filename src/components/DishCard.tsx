import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { formatUZS, MenuItem } from '@/models/menu-item';
import { colors, radius, shadow } from '@/theme/colors';

type Props = {
  item: MenuItem;
  onPress: () => void;
};

// One dish in the menu list. The whole card opens the dish.
export default function DishCard({ item, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatUZS(item.price)}, ${item.prepTimeMin} minutes`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={item.name}
      />
      <View style={styles.body}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.row}>
          <Text style={styles.price}>{formatUZS(item.price)}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.prepTimeMin} min</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow,
  },
  image: { width: '100%', height: 160 },
  body: { padding: 16, gap: 8 },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  description: { fontSize: 16, lineHeight: 22, color: colors.muted },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  price: { fontSize: 18, fontWeight: '800', color: colors.primary },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: { fontSize: 16, fontWeight: '700', color: colors.accent },
});
