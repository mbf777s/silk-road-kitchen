import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton';
import PrimaryButton from '@/components/PrimaryButton';
import Stepper from '@/components/Stepper';
import { useBooking } from '@/context/booking-context';
import { formatUZS } from '@/models/menu-item';
import { PreOrder } from '@/models/order';
import { dayLabel } from '@/models/time';
import { colors, radius } from '@/theme/colors';

export default function PreOrderScreen() {
  const { service, draft, draftTable: table, draftReady, cart, setQuantity, confirm } = useBooking();
  const preOrder = new PreOrder(cart);
  const open = draft.time ? service.preOrderOpen(draft.date, draft.time, new Date()) : true;
  const withDishes = open && cart.length > 0;

  const onConfirm = () => {
    const code = confirm(withDishes);
    router.replace({ pathname: '/confirmed', params: { code } });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackButton fallback="/book" />
        <Text style={styles.title} accessibilityRole="header">
          Pre-order
        </Text>

        {draftReady && table && draft.time ? (
          <View style={styles.summary}>
            <View style={styles.summaryText}>
              <Text style={styles.summaryMain}>
                {dayLabel(draft.date)} at {draft.time}
              </Text>
              <Text style={styles.summaryLine}>
                Table #{table.number} · {table.zone}
              </Text>
              <Text style={styles.summaryLine}>
                {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit the booking"
              onPress={() => router.push('/book')}
              style={({ pressed }) => [styles.editButton, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.editText}>Edit</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.body}>Choose a day, a time and your details first.</Text>
            <PrimaryButton title="Book a table" onPress={() => router.push('/book')} />
          </View>
        )}

        {!open && (
          <View style={styles.closed} accessibilityLiveRegion="polite">
            <Text style={styles.closedTitle}>Pre-orders are closed for this time</Text>
            <Text style={styles.body}>
              The kitchen needs dishes at least 2 hours before the booking. You can still book the
              table and order when you arrive.
            </Text>
          </View>
        )}

        {open && cart.length === 0 && (
          <Text style={styles.body}>
            The pre-order is optional. Add dishes so the kitchen starts cooking before you arrive, or
            confirm the table only.
          </Text>
        )}

        {open &&
          cart.map((item) => (
            <View key={item.menuItem.id} style={styles.card}>
              <Text style={styles.dishName}>{item.menuItem.name}</Text>
              <Text style={styles.muted}>{formatUZS(item.menuItem.price)} each</Text>
              <View style={styles.itemRow}>
                <Stepper
                  value={item.quantity}
                  onChange={(q) => setQuantity(item.menuItem.id, q)}
                  min={0}
                  max={20}
                  label={item.menuItem.name}
                />
                <Text style={styles.subtotal}>{formatUZS(item.subtotal())}</Text>
              </View>
            </View>
          ))}

        {withDishes && (
          <>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUZS(preOrder.total())}</Text>
            </View>
            {draft.time && (
              <View style={styles.kitchen}>
                <Text style={styles.kitchenLabel}>Kitchen starts cooking at</Text>
                <Text style={styles.kitchenTime}>{preOrder.cookingStartTime(draft.time)}</Text>
                <Text style={styles.body}>
                  The longest dish takes {preOrder.maxPrepTime()} minutes, so your food is ready at{' '}
                  {draft.time}.
                </Text>
              </View>
            )}
          </>
        )}

        <View style={styles.buttons}>
          {open && <PrimaryButton title="+ Add dishes" variant="outline" onPress={() => router.dismissTo('/menu')} />}
          <PrimaryButton
            title={withDishes || open ? 'Confirm booking' : 'Confirm table only'}
            variant="accent"
            disabled={!draftReady}
            onPress={onConfirm}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 32, gap: 16 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  summary: {
    backgroundColor: colors.primary,
    borderRadius: radius,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryText: { flex: 1, gap: 4 },
  summaryMain: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  summaryLine: { color: '#FFFFFF', fontSize: 17 },
  editButton: {
    minHeight: 48,
    minWidth: 72,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 8,
  },
  closed: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 2,
    borderColor: colors.danger,
    padding: 16,
    gap: 6,
  },
  closedTitle: { fontSize: 18, fontWeight: '700', color: colors.danger },
  dishName: { fontSize: 18, fontWeight: '700', color: colors.text },
  muted: { fontSize: 16, color: colors.muted },
  body: { fontSize: 17, lineHeight: 24, color: colors.text },
  itemRow: { marginTop: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  subtotal: { fontSize: 18, fontWeight: '700', color: colors.text },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { fontSize: 20, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 24, fontWeight: '700', color: colors.text },
  kitchen: {
    backgroundColor: colors.surface,
    borderRadius: radius,
    borderWidth: 2,
    borderColor: colors.accent,
    padding: 20,
    gap: 4,
  },
  kitchenLabel: { fontSize: 17, fontWeight: '700', color: colors.accent },
  kitchenTime: { fontSize: 32, fontWeight: '700', color: colors.text },
  buttons: { gap: 12, marginTop: 8 },
});
