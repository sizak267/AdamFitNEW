import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StoreProvider, useStore } from '../src/store';

function Inner() {
  const { settings } = useStore();
  return (
    <>
      <StatusBar style={settings.dark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}

export default function Root() {
  return (
    <StoreProvider>
      <Inner />
    </StoreProvider>
  );
}
