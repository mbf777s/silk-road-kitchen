import { Tabs } from 'expo-router';
import { colors } from '@/theme/colors';

// Text-only tabs, as in the wireframe: big labels, the active one in cobalt.
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarIcon: () => null,
        tabBarIconStyle: { display: 'none' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 17, fontWeight: '700' },
        tabBarStyle: { height: 64, backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarItemStyle: { justifyContent: 'center' },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
    </Tabs>
  );
}
