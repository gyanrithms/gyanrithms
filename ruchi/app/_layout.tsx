import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuctionProvider } from '../services/AuctionContext';

export default function RootLayout() {
  return (
    <AuctionProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)/login" options={{ presentation: 'modal' }} />
        <Stack.Screen name="(auth)/register" options={{ presentation: 'modal' }} />
        <Stack.Screen name="auction/[id]" />
      </Stack>
    </AuctionProvider>
  );
}
