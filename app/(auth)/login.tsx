import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Dimensions,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { changeLanguage } from "../../src/config/i18n";

const { width, height } = Dimensions.get("window");

// Responsive sizing functions
const wp = (percentage: number) => (width * percentage) / 100;
const hp = (percentage: number) => (height * percentage) / 100;

export default function LoginScreen() {
  const { t, i18n } = useTranslation();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const isRTL = i18n.language === "ar";

  const handleLogin = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace("/(tabs)");
    }, 1500);
  };

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`);
  };

  const toggleLanguage = async () => {
    const newLang = i18n.language === "en" ? "ar" : "en";

    Alert.alert(
      i18n.language === "en" ? "Change Language" : "تغيير اللغة",
      i18n.language === "en"
        ? "Please close and restart the app to apply RTL/LTR changes."
        : "يرجى إغلاق التطبيق وإعادة تشغيله لتطبيق تغييرات RTL/LTR.",
      [
        {
          text: i18n.language === "en" ? "Cancel" : "إلغاء",
          style: "cancel",
        },
        {
          text: i18n.language === "en" ? "OK" : "موافق",
          onPress: async () => {
            await changeLanguage(newLang);
          },
        },
      ]
    );
  };

  const currentLanguage = i18n.language === "en" ? "EN" : "العربية";

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "left", "right"]}>
      {/* Language Toggle Button */}
      <View
        className="absolute z-10"
        style={{
          top: hp(6),
          [isRTL ? "left" : "right"]: wp(4),
        }}
      >
        <View className="flex-row justify-end px-6 py-3">
          <TouchableOpacity
            onPress={toggleLanguage}
            className="flex-row items-center bg-primary rounded-full"
            style={{
              paddingHorizontal: wp(4),
              paddingVertical: hp(1),
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 3,
            }}
          >
            <Ionicons name="language" size={wp(4.5)} color="#FFFFFF" />
            <Text
              className="text-white font-semibold"
              style={{
                fontSize: wp(3.5),
                [isRTL ? "marginRight" : "marginLeft"]: wp(2),
              }}
            >
              {currentLanguage}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View
            className="flex-1"
            style={{ paddingHorizontal: wp(6), paddingTop: hp(1) }}
          >
            {/* Logo/Image */}
            <View
              className="items-center"
              style={{ marginBottom: hp(3), marginTop: hp(8) }}
            >
              <Image
                source={require("../../assets/images/login.jpg")}
                style={{
                  width: wp(85),
                  height: hp(25),
                  borderRadius: 24,
                }}
                resizeMode="cover"
              />
            </View>

            {/* Header */}
            <View style={{ marginBottom: hp(3) }}>
              <Text
                className="font-bold text-dark"
                style={{
                  fontSize: wp(7.5),
                  marginBottom: hp(1),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("auth.welcomeBack")}
              </Text>
              <Text
                className="text-gray-600"
                style={{
                  fontSize: wp(4),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("auth.signInToContinue")}
              </Text>
            </View>

            {/* Input Fields */}
            <View style={{ marginBottom: hp(2) }}>
              <Input
                icon="phone"
                placeholder={t("auth.phoneNumber")}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                containerClassName="mb-4"
              />

              <Input
                icon="password"
                placeholder={t("auth.password")}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                containerClassName="mb-4"
              />

              {/* Remember Me & Forgot Password */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: hp(1),
                }}
              >
                <TouchableOpacity
                  onPress={() => setRememberMe(!rememberMe)}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <View
                    className={`rounded border-2 items-center justify-center ${
                      rememberMe
                        ? "bg-primary border-primary"
                        : "border-gray-300"
                    }`}
                    style={{
                      width: wp(5),
                      height: wp(5),
                      [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                    }}
                  >
                    {rememberMe && (
                      <Text
                        className="text-white font-bold"
                        style={{ fontSize: wp(3) }}
                      >
                        ✓
                      </Text>
                    )}
                  </View>
                  <Text
                    className="text-dark"
                    style={{
                      fontSize: wp(3.8),
                      maxWidth: wp(35),
                      [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                    }}
                  >
                    {t("auth.rememberMe")}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => router.push("/(auth)/forgot-password")}
                >
                  <Text
                    className="text-primary font-semibold"
                    style={{ fontSize: wp(3.8) }}
                  >
                    {t("auth.forgotPassword")}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <View style={{ marginBottom: hp(4) }}>
              <Button
                title={t("auth.logIn")}
                onPress={handleLogin}
                loading={loading}
                size="lg"
                className="w-full"
              />
            </View>

            {/* Divider */}
            <View
              className="flex-row items-center"
              style={{ marginBottom: hp(3) }}
            >
              <View className="flex-1 h-px bg-gray-200" />
              <Text
                className="text-gray-500 font-medium uppercase"
                style={{
                  marginHorizontal: wp(4),
                  fontSize: wp(3),
                }}
              >
                {t("auth.orContinueWith")}
              </Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Social Login Buttons */}
            <View style={{ marginBottom: hp(3) }}>
              {/* Google */}
              <TouchableOpacity
                onPress={() => handleSocialLogin("google")}
                className="flex-row items-center justify-center bg-white border border-gray-300 rounded-xl"
                style={{
                  paddingVertical: hp(1.75),
                  marginBottom: hp(1.5),
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-google" size={wp(5.5)} color="#DB4437" />
                <Text
                  className="text-gray-800 font-semibold"
                  style={{
                    fontSize: wp(4),
                    [isRTL ? "marginRight" : "marginLeft"]: wp(3),
                  }}
                >
                  Google
                </Text>
              </TouchableOpacity>

              {/* Facebook */}
              <TouchableOpacity
                onPress={() => handleSocialLogin("facebook")}
                className="flex-row items-center justify-center bg-white border border-gray-300 rounded-xl"
                style={{
                  paddingVertical: hp(1.75),
                  marginBottom: hp(1.5),
                }}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-facebook" size={wp(5.5)} color="#1877F2" />
                <Text
                  className="text-gray-800 font-semibold"
                  style={{
                    fontSize: wp(4),
                    [isRTL ? "marginRight" : "marginLeft"]: wp(3),
                  }}
                >
                  Facebook
                </Text>
              </TouchableOpacity>

              {/* Apple */}
              <TouchableOpacity
                onPress={() => handleSocialLogin("apple")}
                className="flex-row items-center justify-center bg-white border border-gray-300 rounded-xl"
                style={{ paddingVertical: hp(1.75) }}
                activeOpacity={0.7}
              >
                <Ionicons name="logo-apple" size={wp(5.5)} color="#000000" />
                <Text
                  className="text-gray-800 font-semibold"
                  style={{
                    fontSize: wp(4),
                    [isRTL ? "marginRight" : "marginLeft"]: wp(3),
                  }}
                >
                  Apple
                </Text>
              </TouchableOpacity>
            </View>

            {/* Sign Up Link */}
            <View
              className="flex-row items-center justify-center"
              style={{ paddingBottom: hp(2) }}
            >
              <Text className="text-gray-600" style={{ fontSize: wp(4) }}>
                {t("auth.newMember")}{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
                <Text
                  className="text-primary font-bold"
                  style={{ fontSize: wp(4) }}
                >
                  {t("auth.registerNow")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
