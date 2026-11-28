import { useStore } from './store';

export const ACCENTS = ['#ff5a36', '#2e9bff', '#2ecc71', '#b66dff', '#ffc233'];

export function useTheme() {
  const { settings } = useStore();
  const d = settings.dark;
  return {
    accent: settings.accent,
    bg: d ? '#0e0f12' : '#f4f5f7',
    card: d ? '#1a1c21' : '#ffffff',
    text: d ? '#f2f3f5' : '#14161a',
    sub: d ? '#8b909a' : '#6b707a',
    dark: d,
  };
}

export const fmt = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
