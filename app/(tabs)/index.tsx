import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, Vibration, View } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';
import { useStore } from '../../src/store';
import { fmt, useTheme } from '../../src/theme';

type Phase = 'idle' | 'work' | 'rest' | 'done';

export default function Timer() {
  const t = useTheme();
  const { settings, addSession } = useStore();
  const [phase, setPhase] = useState<Phase>('idle');
  const [left, setLeft] = useState(settings.workSec);
  const [round, setRound] = useState(1);
  const [paused, setPaused] = useState(false);
  const total = useRef(0);

  useKeepAwake();

  useEffect(() => {
    if (phase === 'idle') setLeft(settings.workSec);
  }, [settings.workSec, phase]);

  useEffect(() => {
    if (phase === 'idle' || phase === 'done' || paused) return;
    const id = setInterval(() => {
      total.current += 1;
      setLeft((l) => l - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [phase, paused]);

  useEffect(() => {
    if (left > 0 || phase === 'idle' || phase === 'done') return;
    Vibration.vibrate(300);
    if (phase === 'work') {
      if (round >= settings.rounds) return finish();
      setPhase('rest');
      setLeft(settings.restSec);
    } else {
      setRound((r) => r + 1);
      setPhase('work');
      setLeft(settings.workSec);
    }
  }, [left]);

  function finish() {
    Vibration.vibrate([0, 400, 150, 400]);
    addSession({ date: Date.now(), seconds: total.current, rounds: round });
    setPhase('done');
  }
  function start() {
    total.current = 0;
    setRound(1);
    setPaused(false);
    setPhase('work');
    setLeft(settings.workSec);
  }
  function stop() {
    if (total.current > 5) addSession({ date: Date.now(), seconds: total.current, rounds: round });
    setPhase('idle');
    setPaused(false);
  }

  const color = phase === 'rest' ? '#2ecc71' : t.accent;
  const label = { idle: 'Готов?', work: 'Работа', rest: 'Отдых', done: 'Готово!' }[phase];

  return (
    <View style={[s.wrap, { backgroundColor: t.bg }]}>
      <Text style={[s.label, { color }]}>{label}</Text>
      <View style={[s.ring, { borderColor: color, backgroundColor: t.card }]}>
        <Text style={[s.time, { color: t.text }]}>{fmt(Math.max(left, 0))}</Text>
        <Text style={{ color: t.sub, fontSize: 16 }}>
          Раунд {Math.min(round, settings.rounds)} / {settings.rounds}
        </Text>
      </View>
      <View style={s.row}>
        {phase === 'idle' || phase === 'done' ? (
          <Btn text="Старт" bg={t.accent} onPress={start} />
        ) : (
          <>
            <Btn text={paused ? 'Продолжить' : 'Пауза'} bg={t.card} fg={t.text} onPress={() => setPaused((p) => !p)} />
            <Btn text="Стоп" bg={t.accent} onPress={stop} />
          </>
        )}
      </View>
    </View>
  );
}

function Btn({ text, bg, fg = '#fff', onPress }: { text: string; bg: string; fg?: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[s.btn, { backgroundColor: bg }]}>
      <Text style={{ color: fg, fontSize: 18, fontWeight: '700' }}>{text}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28 },
  label: { fontSize: 30, fontWeight: '800' },
  ring: { width: 260, height: 260, borderRadius: 130, borderWidth: 10, alignItems: 'center', justifyContent: 'center' },
  time: { fontSize: 64, fontWeight: '800', fontVariant: ['tabular-nums'] },
  row: { flexDirection: 'row', gap: 14 },
  btn: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 16 },
});
