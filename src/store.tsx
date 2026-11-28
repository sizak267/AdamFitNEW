import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Settings = { accent: string; dark: boolean; workSec: number; restSec: number; rounds: number };
export type Session = { date: number; seconds: number; rounds: number };
export type Counter = { id: string; name: string; count: number };
type State = { settings: Settings; sessions: Session[]; counters: Counter[] };
type Store = State & {
  updateSettings: (p: Partial<Settings>) => void;
  addSession: (s: Session) => void;
  setCounters: (c: Counter[]) => void;
  resetAll: () => void;
};

const DEF: State = {
  settings: { accent: '#ff5a36', dark: true, workSec: 40, restSec: 20, rounds: 8 },
  sessions: [],
  counters: [
    { id: '1', name: 'Отжимания', count: 0 },
    { id: '2', name: 'Приседания', count: 0 },
    { id: '3', name: 'Пресс', count: 0 },
  ],
};
const KEY = 'adamfit:v1';
const Ctx = createContext<Store>(null as unknown as Store);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(DEF);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) {
          const d = JSON.parse(raw);
          setState({ ...DEF, ...d, settings: { ...DEF.settings, ...d.settings } });
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  const store: Store = {
    ...state,
    updateSettings: (p) => setState((s) => ({ ...s, settings: { ...s.settings, ...p } })),
    addSession: (x) => setState((s) => ({ ...s, sessions: [x, ...s.sessions].slice(0, 500) })),
    setCounters: (counters) => setState((s) => ({ ...s, counters })),
    resetAll: () => setState({ ...DEF, settings: state.settings }),
  };
  if (!ready) return null;
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
