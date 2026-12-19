import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';

// A screen that is planned in a later roadmap phase.
export default function Placeholder({ title, phase }: { title: string; phase: number }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.box}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>Coming in phase {phase}.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  box: { padding: 20, gap: 8 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  text: { fontSize: 18, color: colors.muted },
});
