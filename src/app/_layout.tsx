import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BookingProvider } from '@/context/booking-context';
import { colors } from '@/theme/colors';

// The tabs sit at the bottom of this stack; other screens open above them.
export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </BookingProvider>
  );
}
