import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme';

const icon = (n: keyof typeof Ionicons.glyphMap) => ({ color, size }: { color: string; size: number }) =>
  <Ionicons name={n} size={size} color={color} />;

export default function TabsLayout() {
  const t = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: t.bg },
        headerTintColor: t.text,
        tabBarStyle: { backgroundColor: t.card, borderTopColor: t.card },
        tabBarActiveTintColor: t.accent,
        tabBarInactiveTintColor: t.sub,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Таймер', tabBarIcon: icon('timer-outline') }} />
      <Tabs.Screen name="counters" options={{ title: 'Счётчики', tabBarIcon: icon('add-circle-outline') }} />
      <Tabs.Screen name="stats" options={{ title: 'Статистика', tabBarIcon: icon('bar-chart-outline') }} />
      <Tabs.Screen name="settings" options={{ title: 'Настройки', tabBarIcon: icon('settings-outline') }} />
    </Tabs>
  );
}
