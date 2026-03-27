import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Simulate an auth check (e.g., checking for a token in storage)
  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 1000);
  }, []);

  if (!isLoaded) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#1A1D4D",
        }}>
        <ActivityIndicator size="large" color="#FD9222" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false, // We use custom headers in our screens
          animation: "slide_from_right",
          contentStyle: { backgroundColor: "#F8FAFC" },
        }}>
        {/* 1. Auth Group: Where users start */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />

        {/* 2. Owner Group: The main dashboard app */}
        <Stack.Screen
          name="(owner)"
          options={{
            headerShown: false,
            gestureEnabled: false, // Prevents swiping back into login
          }}
        />
      </Stack>
    </>
  );
}
