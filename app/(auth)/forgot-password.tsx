import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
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

const wp = (percentage: number) => (width * percentage) / 100;
const hp = (percentage: number) => (height * percentage) / 100;

export default function ForgotPasswordScreen() {
  const { t, i18n } = useTranslation();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const isRTL = i18n.language === "ar";

  const handleSendCode = async () => {
    if (!phoneNumber) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL ? "يرجى إدخال رقم الهاتف" : "Please enter your phone number"
      );
      return;
    }

    // Phone validation (basic check for numbers only)
    const phoneRegex = /^[0-9]{10,}$/;
    if (!phoneRegex.test(phoneNumber.replace(/[\s-]/g, ""))) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL
          ? "يرجى إدخال رقم هاتف صحيح (10 أرقام على الأقل)"
          : "Please enter a valid phone number (at least 10 digits)"
      );
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push("/(auth)/reset-password");
    }, 1500);
  };

  const toggleLanguage = async () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    Alert.alert(
      i18n.language === "en" ? "Change Language" : "تغيير اللغة",
      i18n.language === "en"
        ? "Please close and restart the app to apply RTL/LTR changes."
        : "يرجى إغلاق التطبيق وإعادة تشغيله لتطبيق تغييرات RTL/LTR.",
      [
        { text: i18n.language === "en" ? "Cancel" : "إلغاء", style: "cancel" },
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
          top: hp(8),
          [isRTL ? "left" : "right"]: wp(6),
        }}
      >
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
            style={{ paddingHorizontal: wp(6), paddingTop: hp(2) }}
          >
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.replace("/(auth)/login")}
              className="mb-4"
              style={{
                width: wp(10),
                height: wp(10),
                borderRadius: wp(5),
                backgroundColor: "#F3F4F6",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name={isRTL ? "arrow-forward" : "arrow-back"}
                size={wp(5)}
                color="#4A4A4A"
              />
            </TouchableOpacity>

            {/* Illustration */}
            <View
              className="items-center"
              style={{ marginBottom: hp(3), marginTop: hp(2) }}
            >
              <View
                className="bg-primary-light rounded-full items-center justify-center"
                style={{
                  width: wp(35),
                  height: wp(35),
                  marginBottom: hp(2),
                }}
              >
                <Ionicons name="lock-closed" size={wp(18)} color="#FBC9D2" />
              </View>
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
                {isRTL ? "نسيت كلمة المرور؟" : "Forgot Password?"}
              </Text>
              <Text
                className="text-gray-600"
                style={{
                  fontSize: wp(4),
                  lineHeight: wp(6),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL
                  ? "لا تقلق! أدخل رقم هاتفك وسنرسل لك رمز التحقق لإعادة تعيين كلمة المرور"
                  : "Don't worry! Enter your phone number and we'll send you a verification code to reset your password"}
              </Text>
            </View>

            {/* Phone Number Input */}
            <View style={{ marginBottom: hp(3) }}>
              <Input
                icon="phone"
                placeholder={isRTL ? "رقم الهاتف" : "Phone Number"}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                containerClassName="mb-4"
              />
            </View>

            {/* Info Box */}
            <View
              className="bg-blue-50 rounded-xl border border-blue-200 flex-row"
              style={{
                padding: wp(4),
                marginBottom: hp(3),
              }}
            >
              <Ionicons
                name="information-circle"
                size={wp(6)}
                color="#3B82F6"
                style={{
                  [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                }}
              />
              <Text
                className="text-blue-700 flex-1"
                style={{
                  fontSize: wp(3.5),
                  lineHeight: wp(5.5),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL
                  ? "سنرسل رمز مكون من 6 أرقام إلى رقم هاتفك عبر رسالة نصية."
                  : "We'll send a 6-digit code to your phone number via SMS."}
              </Text>
            </View>

            {/* Send Code Button */}
            <View style={{ marginBottom: hp(3) }}>
              <Button
                title={isRTL ? "إرسال الرمز" : "Send Code"}
                onPress={handleSendCode}
                loading={loading}
                size="lg"
                className="w-full"
              />
            </View>

            {/* Back to Login */}
            <View className="flex-row items-center justify-center">
              <Text className="text-gray-600" style={{ fontSize: wp(4) }}>
                {isRTL ? "تذكرت كلمة المرور؟ " : "Remember your password? "}
              </Text>
              <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
                <Text
                  className="text-primary font-bold"
                  style={{ fontSize: wp(4) }}
                >
                  {isRTL ? "تسجيل الدخول" : "Sign In"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
