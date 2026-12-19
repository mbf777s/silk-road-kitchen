import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BookingSummary from '@/components/BookingSummary';
import PrimaryButton from '@/components/PrimaryButton';
import { useBooking } from '@/context/booking-context';
import { Booking } from '@/models/booking';
import { colors, radius } from '@/theme/colors';

export default function MyBookingsScreen() {
  const { guest } = useBooking();
  const bookings = [...guest.bookings].reverse(); // newest first

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          My bookings
        </Text>

        {bookings.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.body}>No bookings yet. Book a table and pre-order your plov.</Text>
            <PrimaryButton title="Book a table" onPress={() => router.push('/book')} />
          </View>
        ) : (
          bookings.map((booking) => <BookingCard key={booking.code} booking={booking} />)
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const { service, refresh } = useBooking();
  const [asking, setAsking] = useState(false);
  const cancelled = booking.status === 'cancelled';

  const cancel = () => {
    service.cancelBooking(booking);
    setAsking(false);
    refresh();
  };

  return (
    <View style={[styles.booking, cancelled && styles.cancelled]}>
      <View style={styles.header}>
        <Text style={styles.code}>{booking.code}</Text>
        <View style={[styles.badge, cancelled ? styles.badgeCancelled : styles.badgeConfirmed]}>
          <Text style={styles.badgeText}>{cancelled ? 'Cancelled' : 'Confirmed'}</Text>
        </View>
      </View>

      <BookingSummary booking={booking} />

      {!cancelled &&
        (asking ? (
          <View style={styles.ask} accessibilityLiveRegion="polite">
            <Text style={styles.body}>Cancel this booking? The table will be given to other guests.</Text>
            <PrimaryButton title="Yes, cancel" variant="accent" onPress={cancel} />
            <PrimaryButton title="Keep it" variant="outline" onPress={() => setAsking(false)} />
          </View>
        ) : (
          <PrimaryButton title="Cancel booking" variant="outline" onPress={() => setAsking(true)} />
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 20 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  empty: { gap: 16 },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
  booking: { gap: 10 },
  cancelled: { opacity: 0.6 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  code: { fontSize: 22, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  badgeConfirmed: { backgroundColor: colors.success },
  badgeCancelled: { backgroundColor: colors.muted },
  badgeText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  ask: {
    gap: 10,
    padding: 16,
    borderRadius: radius,
    borderWidth: 2,
    borderColor: colors.accent,
    backgroundColor: colors.surface,
  },
});
