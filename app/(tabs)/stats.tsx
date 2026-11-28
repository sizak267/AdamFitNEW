import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useStore } from '../../src/store';
import { fmt, useTheme } from '../../src/theme';

export default function Stats() {
  const t = useTheme();
  const { sessions } = useStore();
  const totalSec = sessions.reduce((a, x) => a + x.seconds, 0);
  const week = Date.now() - 7 * 864e5;
  const weekCount = sessions.filter((x) => x.date > week).length;

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16 }}>
      <View style={s.row}>
        <Tile t={t} v={String(sessions.length)} l="тренировок" />
        <Tile t={t} v={String(weekCount)} l="за 7 дней" />
        <Tile t={t} v={fmt(totalSec)} l="всего" />
      </View>
      <FlatList
        data={sessions}
        keyExtractor={(x) => String(x.date)}
        contentContainerStyle={{ gap: 8, paddingTop: 12 }}
        ListEmptyComponent={<Text style={{ color: t.sub, textAlign: 'center', marginTop: 40 }}>Пока пусто — начните тренировку</Text>}
        renderItem={({ item }) => (
          <View style={[s.item, { backgroundColor: t.card }]}>
            <Text style={{ color: t.text }}>{new Date(item.date).toLocaleString('ru-RU')}</Text>
            <Text style={{ color: t.accent, fontWeight: '700' }}>
              {fmt(item.seconds)} · {item.rounds} р.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

function Tile({ t, v, l }: { t: ReturnType<typeof useTheme>; v: string; l: string }) {
  return (
    <View style={[s.tile, { backgroundColor: t.card }]}>
      <Text style={{ color: t.accent, fontSize: 26, fontWeight: '800' }}>{v}</Text>
      <Text style={{ color: t.sub }}>{l}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  tile: { flex: 1, padding: 14, borderRadius: 16, alignItems: 'center' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 14, borderRadius: 12 },
});
