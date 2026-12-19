import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DishCard from '@/components/DishCard';
import { categories, menu } from '@/data/menu';
import { colors } from '@/theme/colors';

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 24 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  group: { gap: 12 },
  heading: { fontSize: 22, fontWeight: '800', color: colors.accent },
});
