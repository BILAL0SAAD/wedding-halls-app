import React, { useEffect } from "react";
import { router } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  useEffect(() => {
    const hasSeenOnboarding = false;
    const isLoggedIn = false;

    setTimeout(() => {
      if (!hasSeenOnboarding) {
        router.replace("/onboarding");
      } else if (!isLoggedIn) {
        router.replace("/(auth)/login");
      } else {
        router.replace("/(tabs)");
      }
    }, 1000);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-primary" edges={["top", "bottom"]}>
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="white" />
      </View>
    </SafeAreaView>
  );
}
