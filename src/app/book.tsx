import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '@/components/BackButton';
import Chip from '@/components/Chip';
import PrimaryButton from '@/components/PrimaryButton';
import Stepper from '@/components/Stepper';
import { useBooking } from '@/context/booking-context';
import { dayLabel, nextDays, startOf, timeSlots, toMinutes } from '@/models/time';
import { colors, radius } from '@/theme/colors';

export default function BookTableScreen() {
  const { service, draft, setDraft } = useBooking();
  const now = new Date();
  const days = nextDays(now);
  const isPast = (day: string, time: string) => startOf(day, time) <= now;
  const notPast = (time: string) => !isPast(draft.date, time);

  // chooseSlot(date, time, guests) -> findFreeTable(date, time, guests), as in the sequence diagram
  const table = draft.time ? service.findFreeTable(draft.date, draft.time, draft.guests) : null;
  // The 4 free times closest to the one the guest wanted.
  const otherTimes = draft.time && !table ? closest(service.suggestTimes(draft.date, draft.guests, notPast), draft.time, 4) : [];
  const phoneOk = draft.phone.replace(/\D/g, '').length >= 9;
  const canContinue = table !== null && draft.name.trim().length > 0 && phoneOk;

  const chooseDay = (day: string) =>
    setDraft({ date: day, time: draft.time && !isPast(day, draft.time) ? draft.time : null });

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <BackButton fallback="/" />
        <Text style={styles.title} accessibilityRole="header">
          Book a table
        </Text>

        <Text style={styles.label}>Day</Text>
        <View style={styles.grid}>
          {days.map((day) => (
            <Chip key={day} label={dayLabel(day, true)} selected={day === draft.date} onPress={() => chooseDay(day)} />
          ))}
        </View>

        <Text style={styles.label}>Time</Text>
        <View style={styles.grid}>
          {timeSlots.map((time) => (
            <Chip
              key={time}
              label={time}
              selected={time === draft.time}
              disabled={isPast(draft.date, time)}
              onPress={() => setDraft({ time })}
            />
          ))}
        </View>

        <View style={styles.guestsRow}>
          <Text style={styles.label}>Guests</Text>
          <Stepper value={draft.guests} onChange={(guests) => setDraft({ guests })} min={1} max={8} label="Guests" />
        </View>

        {!draft.time ? (
          <Text style={styles.hint}>Choose a time to see a free table.</Text>
        ) : table ? (
          <View style={[styles.result, styles.found]} accessibilityLiveRegion="polite">
            <Text style={styles.resultTitle}>
              Table #{table.number} · {table.zone} · {table.seats} seats is free
            </Text>
            <Text style={styles.resultText}>
              {dayLabel(draft.date)} at {draft.time}, for {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'}.
            </Text>
          </View>
        ) : (
          <View style={[styles.result, styles.notFound]} accessibilityLiveRegion="polite">
            <Text style={styles.resultTitle}>
              No free table for {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'} at {draft.time}
            </Text>
            {otherTimes.length > 0 ? (
              <>
                <Text style={styles.resultText}>These times on {dayLabel(draft.date)} still have a table:</Text>
                <View style={styles.grid}>
                  {otherTimes.map((time) => (
                    <Chip key={time} label={time} onPress={() => setDraft({ time })} />
                  ))}
                </View>
              </>
            ) : (
              <Text style={styles.resultText}>This day is fully booked. Please choose another day.</Text>
            )}
          </View>
        )}

        <Text style={styles.label}>Your details</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Name"
          value={draft.name}
          onChangeText={(name) => setDraft({ name })}
          autoComplete="name"
        />
        <TextInput
          style={styles.input}
          placeholder="Phone, e.g. +998 90 123 45 67"
          placeholderTextColor={colors.muted}
          accessibilityLabel="Phone"
          value={draft.phone}
          onChangeText={(phone) => setDraft({ phone })}
          keyboardType="phone-pad"
          autoComplete="tel"
        />

        <PrimaryButton title="Continue to pre-order" disabled={!canContinue} onPress={() => router.push('/preorder')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40, gap: 14 },
  title: { fontSize: 30, fontWeight: '800', color: colors.primary },
  label: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  guestsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  hint: { fontSize: 17, color: colors.muted },
  result: { borderRadius: radius, borderWidth: 2, padding: 16, gap: 8, backgroundColor: colors.surface },
  found: { borderColor: colors.success },
  notFound: { borderColor: colors.danger },
  resultTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  resultText: { fontSize: 17, lineHeight: 24, color: colors.text },
  input: {
    minHeight: 56,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    fontSize: 18,
    color: colors.text,
  },
});

function closest(times: string[], wanted: string, count: number): string[] {
  const distance = (t: string) => Math.abs(toMinutes(t) - toMinutes(wanted));
  return [...times].sort((a, b) => distance(a) - distance(b)).slice(0, count).sort();
}
