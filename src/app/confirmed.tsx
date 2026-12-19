import { Href, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BookingSummary from '@/components/BookingSummary';
import PrimaryButton from '@/components/PrimaryButton';
import { useBooking } from '@/context/booking-context';
import { colors, radius, shadow } from '@/theme/colors';

// Close the booking screens, then open a tab.
function goToTab(href: Href) {
  if (router.canDismiss()) router.dismissAll();
  router.navigate(href);
}

export default function BookingConfirmedScreen() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { guest } = useBooking();
  const booking = guest.bookings.find((b) => b.code === code);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {!booking ? (
          <Text style={styles.muted}>This booking was not found.</Text>
        ) : (
          <>
            <View style={styles.header}>
              <View style={styles.check} accessibilityLabel="Success">
                <Text style={styles.checkMark}>✓</Text>
              </View>
              <Text style={styles.title} accessibilityRole="header">
                Booking confirmed
              </Text>
            </View>

            <View style={[styles.codeCard, shadow]}>
              <Text style={styles.muted}>Your booking code</Text>
              <Text style={styles.code} selectable>
                {booking.code}
              </Text>
            </View>

            <BookingSummary booking={booking} />
          </>
        )}

        <View style={styles.buttons}>
          <PrimaryButton title="View my bookings" onPress={() => goToTab('/bookings')} />
          <PrimaryButton title="Back to Home" variant="outline" onPress={() => goToTab('/')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 16 },
  header: { alignItems: 'center', gap: 12, paddingTop: 12 },
  check: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { color: '#FFFFFF', fontSize: 44, fontWeight: '700', lineHeight: 52 },
  title: { fontSize: 30, fontWeight: '800', color: colors.text, textAlign: 'center' },
  codeCard: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    alignItems: 'center',
    gap: 4,
  },
  // Big and spaced out so it is easy to read aloud over the phone.
  code: { fontSize: 36, fontWeight: '700', color: colors.primary, letterSpacing: 3 },
  muted: { fontSize: 16, color: colors.muted },
  buttons: { gap: 12, marginTop: 8 },
});
