import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useStore } from '../../src/store';
import { ACCENTS, useTheme } from '../../src/theme';

export default function SettingsScreen() {
  const t = useTheme();
  const { settings, updateSettings, resetAll } = useStore();

  const Step = ({ label, k, step, min, max }: { label: string; k: 'workSec' | 'restSec' | 'rounds'; step: number; min: number; max: number }) => (
    <View style={[s.card, { backgroundColor: t.card }]}>
      <Text style={{ color: t.text, flex: 1, fontSize: 16 }}>{label}</Text>
      <Pressable onPress={() => updateSettings({ [k]: Math.max(min, settings[k] - step) })} style={s.btn}>
        <Text style={{ color: t.accent, fontSize: 26 }}>−</Text>
      </Pressable>
      <Text style={{ color: t.text, fontSize: 18, width: 44, textAlign: 'center' }}>{settings[k]}</Text>
      <Pressable onPress={() => updateSettings({ [k]: Math.min(max, settings[k] + step) })} style={s.btn}>
        <Text style={{ color: t.accent, fontSize: 26 }}>+</Text>
      </Pressable>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Step label="Работа, сек" k="workSec" step={5} min={5} max={600} />
      <Step label="Отдых, сек" k="restSec" step={5} min={5} max={600} />
      <Step label="Раунды" k="rounds" step={1} min={1} max={50} />
      <View style={[s.card, { backgroundColor: t.card }]}>
        <Text style={{ color: t.text, flex: 1, fontSize: 16 }}>Тёмная тема</Text>
        <Switch value={settings.dark} onValueChange={(dark) => updateSettings({ dark })} trackColor={{ true: t.accent }} />
      </View>
      <View style={[s.card, { backgroundColor: t.card }]}>
        <Text style={{ color: t.text, flex: 1, fontSize: 16 }}>Цвет акцента</Text>
        {ACCENTS.map((c) => (
          <Pressable key={c} onPress={() => updateSettings({ accent: c })}
            style={[s.dot, { backgroundColor: c, borderWidth: settings.accent === c ? 3 : 0, borderColor: t.text }]} />
        ))}
      </View>
      <Pressable onPress={resetAll} style={[s.card, { backgroundColor: t.card, justifyContent: 'center' }]}>
        <Text style={{ color: '#e74c3c', fontWeight: '700' }}>Сбросить статистику и счётчики</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, borderRadius: 16 },
  btn: { width: 36, alignItems: 'center' },
  dot: { width: 30, height: 30, borderRadius: 15 },
});
