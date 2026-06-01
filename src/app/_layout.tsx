import { setThemeState } from "@/theme/theme-store";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

SplashScreen.setOptions({
  duration: 500,
  fade: true,
});

export default function RootLayout() {
  // Push the ambient (clock-resolved) theme into Unistyles on launch.
  useEffect(() => {
    setThemeState({});
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="wake"
            options={{ presentation: "fullScreenModal", animation: "fade" }}
          />
          <Stack.Screen
            name="set-alarm"
            options={{ presentation: "formSheet", sheetGrabberVisible: true }}
          />
          <Stack.Screen
            name="onboarding"
            options={{ presentation: "fullScreenModal" }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
