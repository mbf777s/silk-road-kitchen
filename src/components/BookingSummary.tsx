import { StyleSheet, Text, View } from 'react-native';
import { Booking } from '@/models/booking';
import { formatUZS } from '@/models/menu-item';
import { dayLabel } from '@/models/time';
import { colors, radius } from '@/theme/colors';

// Table, day, guests and the pre-order of one booking: used on Booking confirmed and My bookings.
export default function BookingSummary({ booking }: { booking: Booking }) {
  const preOrder = booking.preOrder;
  return (
    <View style={styles.card}>
      <Text style={styles.value}>
        Table #{booking.table.number} ({booking.table.zone})
      </Text>
      <Text style={styles.body}>
        {dayLabel(booking.date)} at {booking.time}
      </Text>
      <Text style={styles.body}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
      </Text>

      {preOrder ? (
        <>
          <View style={styles.divider} />
          <Text style={styles.muted}>Kitchen starts cooking at</Text>
          <Text style={styles.kitchenTime}>{preOrder.cookingStartTime(booking.time)}</Text>
          {preOrder.items.map((item) => (
            <View key={item.menuItem.id} style={styles.row}>
              <Text style={[styles.body, styles.flex]}>
                {item.quantity} × {item.menuItem.name}
              </Text>
              <Text style={styles.body}>{formatUZS(item.subtotal())}</Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.value}>Total</Text>
            <Text style={styles.total}>{formatUZS(preOrder.total())}</Text>
          </View>
        </>
      ) : (
        <Text style={styles.muted}>No pre-order: you order at the table.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 6 },
  muted: { fontSize: 16, color: colors.muted },
  body: { fontSize: 17, color: colors.text },
  value: { fontSize: 18, fontWeight: '700', color: colors.text },
  kitchenTime: { fontSize: 28, fontWeight: '700', color: colors.accent },
  total: { fontSize: 22, fontWeight: '700', color: colors.text },
});
