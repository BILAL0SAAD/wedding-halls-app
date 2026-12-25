import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  Dimensions,
  Animated,
  StatusBar,
  ScrollView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";

const { width, height } = Dimensions.get("window");
const wp = (percentage: number) => (width * percentage) / 100;
const hp = (percentage: number) => (height * percentage) / 100;

export default function WelcomeScreen() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(confettiAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(confettiAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, []);

  const handleContinue = () => {
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView
      className="flex-1 bg-white"
      edges={["top", "left", "right", "bottom"]}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Decorative Background Elements */}
      <View className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden">
        {/* Top Left Circle */}
        <Animated.View
          style={{
            position: "absolute",
            top: -wp(20),
            left: -wp(20),
            width: wp(60),
            height: wp(60),
            borderRadius: wp(30),
            backgroundColor: "#FFF5F7",
            opacity: fadeAnim,
          }}
        />

        {/* Bottom Right Circle */}
        <Animated.View
          style={{
            position: "absolute",
            bottom: -wp(25),
            right: -wp(25),
            width: wp(70),
            height: wp(70),
            borderRadius: wp(35),
            backgroundColor: "#FBC9D2",
            opacity: 0.2,
            transform: [{ scale: scaleAnim }],
          }}
        />

        {/* Floating confetti-like dots */}
        <Animated.View
          style={{
            position: "absolute",
            top: hp(12),
            right: wp(10),
            opacity: confettiAnim,
          }}
        >
          <Text style={{ fontSize: wp(8) }}>🎊</Text>
        </Animated.View>

        <Animated.View
          style={{
            position: "absolute",
            top: hp(20),
            left: wp(15),
            opacity: confettiAnim,
          }}
        >
          <Text style={{ fontSize: wp(6) }}>✨</Text>
        </Animated.View>

        <Animated.View
          style={{
            position: "absolute",
            bottom: hp(25),
            right: wp(20),
            opacity: confettiAnim,
          }}
        >
          <Text style={{ fontSize: wp(7) }}>💐</Text>
        </Animated.View>

        <Animated.View
          style={{
            position: "absolute",
            bottom: hp(30),
            left: wp(10),
            opacity: confettiAnim,
          }}
        >
          <Text style={{ fontSize: wp(5) }}>🎉</Text>
        </Animated.View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: wp(6),
          paddingTop: hp(2),
          paddingBottom: hp(3),
        }}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View className="flex-1 justify-center items-center">
          {/* Success Checkmark Icon */}
          <Animated.View
            className="items-center justify-center bg-success rounded-full"
            style={{
              width: wp(18),
              height: wp(18),
              marginBottom: hp(3),
              transform: [{ scale: scaleAnim }],
              opacity: fadeAnim,
            }}
          >
            <Ionicons name="checkmark" size={wp(10)} color="#FFFFFF" />
          </Animated.View>

          {/* Welcome Image */}
          <Animated.View
            className="items-center"
            style={{
              marginBottom: hp(3),
              transform: [{ scale: scaleAnim }],
              opacity: fadeAnim,
            }}
          >
            <View
              style={{
                shadowColor: "#FBC9D2",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 16,
                elevation: 10,
              }}
            >
              <Image
                source={require("../assets/images/welcome.png")}
                style={{
                  width: wp(70),
                  height: wp(70),
                  borderRadius: 24,
                }}
                resizeMode="cover"
              />
            </View>
          </Animated.View>

          {/* Welcome Text */}
          <Animated.View
            className="items-center"
            style={{
              marginBottom: hp(3),
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim,
            }}
          >
            <Text
              className="font-bold text-dark text-center"
              style={{
                fontSize: wp(7.5),
                marginBottom: hp(1.5),
                textAlign: "center",
              }}
            >
              {isRTL ? "🎊 مرحباً بك! 🎊" : "🎊 Welcome! 🎊"}
            </Text>

            <Text
              className="font-bold text-primary text-center"
              style={{
                fontSize: wp(6),
                marginBottom: hp(2),
                textAlign: "center",
              }}
            >
              {t("welcome.title")}
            </Text>

            <Text
              className="text-gray-600 text-center"
              style={{
                fontSize: wp(3.8),
                paddingHorizontal: wp(4),
                lineHeight: wp(6),
                textAlign: "center",
              }}
            >
              {isRTL
                ? "تم إنشاء حسابك بنجاح! ابدأ في استكشاف أجمل قاعات الأفراح واحجز قاعة أحلامك اليوم 💒"
                : "Your account has been created successfully! Start exploring the most beautiful wedding halls and book your dream venue today 💒"}
            </Text>
          </Animated.View>

          {/* Success Features */}
          <Animated.View
            className="w-full"
            style={{
              marginBottom: hp(4),
              opacity: fadeAnim,
            }}
          >
            <View
              className="flex-row items-center"
              style={{ marginBottom: hp(2) }}
            >
              <View
                className="bg-primary-light rounded-full items-center justify-center"
                style={{
                  width: wp(11),
                  height: wp(11),
                  [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                }}
              >
                <Ionicons name="search" size={wp(5.5)} color="#FBC9D2" />
              </View>
              <Text
                className="text-dark flex-1"
                style={{
                  fontSize: wp(4),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL ? "ابحث عن أفضل القاعات" : "Browse stunning venues"}
              </Text>
            </View>

            <View
              className="flex-row items-center"
              style={{ marginBottom: hp(2) }}
            >
              <View
                className="bg-primary-light rounded-full items-center justify-center"
                style={{
                  width: wp(11),
                  height: wp(11),
                  [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                }}
              >
                <Ionicons name="calendar" size={wp(5.5)} color="#FBC9D2" />
              </View>
              <Text
                className="text-dark flex-1"
                style={{
                  fontSize: wp(4),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL ? "احجز بسهولة" : "Book with ease"}
              </Text>
            </View>

            <View className="flex-row items-center">
              <View
                className="bg-primary-light rounded-full items-center justify-center"
                style={{
                  width: wp(11),
                  height: wp(11),
                  [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                }}
              >
                <Ionicons name="heart" size={wp(5.5)} color="#FBC9D2" />
              </View>
              <Text
                className="text-dark flex-1"
                style={{
                  fontSize: wp(4),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL ? "احتفل بيومك المميز" : "Celebrate your special day"}
              </Text>
            </View>
          </Animated.View>

          {/* Continue Button */}
          <Animated.View
            className="w-full"
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Button
              title={t("welcome.continue")}
              onPress={handleContinue}
              size="lg"
              className="w-full"
            />
          </Animated.View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
