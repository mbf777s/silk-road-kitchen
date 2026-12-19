import { router } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '@/components/PrimaryButton';
import { restaurant } from '@/data/restaurant';
import { colors, radius, shadow } from '@/theme/colors';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">
            {restaurant.name}
          </Text>
          <Text style={styles.hours}>{restaurant.hours}</Text>
        </View>

        <Image
          source={{ uri: restaurant.heroImageUrl }}
          style={styles.hero}
          resizeMode="cover"
          accessibilityLabel="Plov in a large kazan"
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your plov, ready when you sit down</Text>
          <Text style={styles.cardText}>
            Plov takes an hour to cook. Book a table and order your dishes at the same time, and
            the kitchen starts cooking before you arrive.
          </Text>
        </View>

        <View style={styles.buttons}>
          <PrimaryButton title="Book a table" onPress={() => router.push('/book')} />
          <PrimaryButton title="View menu" variant="outline" onPress={() => router.navigate('/menu')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 20 },
  header: { gap: 6 },
  title: { fontSize: 32, fontWeight: '800', color: colors.primary },
  hours: { fontSize: 18, fontWeight: '600', color: colors.muted },
  hero: { width: '100%', height: 220, borderRadius: radius },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 8,
    ...shadow,
  },
  cardTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  cardText: { fontSize: 17, lineHeight: 25, color: colors.text },
  buttons: { gap: 12 },
});
