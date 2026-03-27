import { Redirect } from "expo-router";
import React, { useState, useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

export default function AppIndex() {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState<string | null>(null);

  // Use this effect to check if the owner is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Simulate checking SecureStore or AsyncStorage for a saved login
        // For now, we set it to null so it always starts at Login
        const token = null;
        setUserToken(token);
      } catch (e) {
        console.error("Auth check failed", e);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // While checking if the user is logged in, show a loading spinner
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FD9222" />
      </View>
    );
  }

  // 1. If NO token, redirect to the Login screen
  if (!userToken) {
    return <Redirect href="/(auth)/login" />;
  }

  // 2. If token EXISTS, redirect straight to the Owner Dashboard
  return <Redirect href="/home" />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1A1D4D", // Staying on brand with your Navy Blue
  },
});
