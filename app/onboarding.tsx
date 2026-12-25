import React, { useState, useRef } from "react";
import {
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { OnboardingSlide } from "@/components/onboarding/OnboardingSlide";
import { Button } from "@/components/ui/Button";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    image: require("../assets/images/hands.jpg"),
    titleKey: "onboarding.slide1.title",
    descriptionKey: "onboarding.slide1.description",
  },
  {
    id: "2",
    image: require("../assets/images/hands2.jpg"),
    titleKey: "onboarding.slide2.title",
    descriptionKey: "onboarding.slide2.description",
  },
  {
    id: "3",
    image: require("../assets/images/outhall.jpg"),
    titleKey: "onboarding.slide3.title",
    descriptionKey: "onboarding.slide3.description",
  },
];

export default function OnboardingScreen() {
  const { t, i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleGetStarted = () => {
    router.replace("/(auth)/signup");
  };

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
  };

  const currentLanguage = i18n.language === "en" ? "EN" : "AR";

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      {/* Top Bar - NOT absolute */}
      <View className="px-6 py-3 flex-row  justify-between items-center ">
        {/* Language Toggle */}
        <TouchableOpacity
          onPress={toggleLanguage}
          className="flex-row items-center bg-primary px-4 py-2.5 rounded-full"
        >
          <Ionicons name="language" size={20} color="#FFFFFF" />
          <Text className="text-white text-sm font-semibold ml-2">
            {currentLanguage}
          </Text>
        </TouchableOpacity>

        {/* Skip Button */}
        {currentIndex < slides.length - 1 && (
          <TouchableOpacity
            onPress={handleSkip}
            className="bg-primary px-5 py-2.5 rounded-full"
          >
            <Text className="text-white text-sm font-semibold">
              {t("onboarding.skip")}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Slides */}
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: 0 }}
        style={{ marginTop: -30 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OnboardingSlide
            image={item.image}
            title={t(item.titleKey)}
            description={t(item.descriptionKey)}
          />
        )}
      />

      {/* Bottom Section */}
      <View className="px-8 pb-8">
        {/* Pagination Dots */}
        <View className="flex-row items-center justify-center mb-8">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full mx-1 ${
                index === currentIndex ? "w-8 bg-primary" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </View>

        {/* Next/Get Started Button */}
        <Button
          title={
            currentIndex === slides.length - 1
              ? t("onboarding.getStarted")
              : t("onboarding.next")
          }
          onPress={handleNext}
          size="lg"
          className="w-full"
        />
      </View>
    </SafeAreaView>
  );
}
