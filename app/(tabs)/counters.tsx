import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useStore } from '../../src/store';
import { useTheme } from '../../src/theme';

export default function Counters() {
  const t = useTheme();
  const { counters, setCounters } = useStore();
  const [name, setName] = useState('');

  const change = (id: string, d: number) =>
    setCounters(counters.map((c) => (c.id === id ? { ...c, count: Math.max(0, c.count + d) } : c)));

  return (
    <View style={{ flex: 1, backgroundColor: t.bg, padding: 16 }}>
      <FlatList
        data={counters}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => (
          <View style={[s.card, { backgroundColor: t.card }]}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.text, fontSize: 18, fontWeight: '700' }}>{item.name}</Text>
              <Text style={{ color: t.accent, fontSize: 34, fontWeight: '800' }}>{item.count}</Text>
            </View>
            <Round t="−" onPress={() => change(item.id, -1)} bg={t.bg} fg={t.text} />
            <Round t="+" onPress={() => change(item.id, 1)} bg={t.accent} fg="#fff" />
            <Pressable onLongPress={() => setCounters(counters.filter((c) => c.id !== item.id))}
              onPress={() => setCounters(counters.map((c) => (c.id === item.id ? { ...c, count: 0 } : c)))}>
              <Text style={{ color: t.sub, marginLeft: 6 }}>сброс</Text>
            </Pressable>
          </View>
        )}
        ListFooterComponent={
          <View style={[s.card, { backgroundColor: t.card, marginTop: 12 }]}>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Новое упражнение"
              placeholderTextColor={t.sub}
              style={{ flex: 1, color: t.text, fontSize: 16 }}
            />
            <Round
              t="+"
              bg={t.accent}
              fg="#fff"
              onPress={() => {
                if (!name.trim()) return;
                setCounters([...counters, { id: String(Date.now()), name: name.trim(), count: 0 }]);
                setName('');
              }}
            />
          </View>
        }
      />
      <Text style={{ color: t.sub, textAlign: 'center', marginTop: 8 }}>Долгое нажатие на «сброс» удаляет счётчик</Text>
    </View>
  );
}

function Round({ t, onPress, bg, fg }: { t: string; onPress: () => void; bg: string; fg: string }) {
  return (
    <Pressable onPress={onPress} style={[s.round, { backgroundColor: bg }]}>
      <Text style={{ color: fg, fontSize: 26, fontWeight: '700' }}>{t}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 16 },
  round: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
