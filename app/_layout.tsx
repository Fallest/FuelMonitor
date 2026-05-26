import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { loadAllTestData } from '@helpers/dataController';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Portal } from 'react-native-paper';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('@assets/fonts/SpaceMono-Regular.ttf'),
  });
  const dataLoaded = loadAllTestData()

  useEffect(() => {
    loadAllTestData();

    if (loaded && dataLoaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded, dataLoaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={DarkTheme}>
      <SafeAreaProvider>
        <Portal.Host>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
        </Portal.Host>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
