import React, { useState } from "react";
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
  StatusBar,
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

export default function SignupScreen() {
  const { t, i18n } = useTranslation();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const isRTL = i18n.language === "ar";

  // Password validation checks
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const passwordsMatch = password === confirmPassword && password.length > 0;

  const handleSignup = async () => {
    // Validate password
    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL
          ? "كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم"
          : "Password must contain uppercase, lowercase, and number"
      );
      return;
    }

    if (!passwordsMatch) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL ? "كلمات المرور غير متطابقة" : "Passwords do not match"
      );
      return;
    }

    if (!agreeTerms) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL
          ? "يرجى الموافقة على الشروط والأحكام"
          : "Please agree to terms and conditions"
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/(auth)/verify");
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

  const RequirementItem = ({ met, text }: { met: boolean; text: string }) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: hp(0.8),
      }}
    >
      <View
        className={`rounded-full items-center justify-center ${
          met ? "bg-success" : "bg-gray-300"
        }`}
        style={{
          width: wp(4.5),
          height: wp(4.5),
          [isRTL ? "marginLeft" : "marginRight"]: wp(2),
        }}
      >
        {met ? (
          <Ionicons name="checkmark" size={wp(3)} color="#FFFFFF" />
        ) : (
          <View
            className="bg-gray-400 rounded-full"
            style={{ width: wp(1.5), height: wp(1.5) }}
          />
        )}
      </View>
      <Text
        className={met ? "text-success font-medium" : "text-gray-500"}
        style={{
          fontSize: wp(3.5),
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {text}
      </Text>
    </View>
  );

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
              style={{ marginBottom: hp(2), marginTop: hp(8) }}
            >
              <Image
                source={require("../../assets/images/signup.jpg")}
                style={{
                  width: wp(85),
                  height: hp(22),
                  borderRadius: 24,
                }}
                resizeMode="cover"
              />
            </View>

            {/* Header */}
            <View style={{ marginBottom: hp(2) }}>
              <Text
                className="font-bold text-dark"
                style={{
                  fontSize: wp(7.5),
                  marginBottom: hp(1),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("auth.getStarted")}
              </Text>
              <Text
                className="text-gray-600"
                style={{
                  fontSize: wp(4),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {t("auth.createNewAccount")}
              </Text>
            </View>

            {/* Input Fields */}
            <View style={{ marginBottom: hp(2) }}>
              <Input
                icon="user"
                placeholder={t("auth.fullName")}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                containerClassName="mb-4"
              />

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

              <Input
                icon="password"
                placeholder={isRTL ? "تأكيد كلمة المرور" : "Confirm Password"}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                containerClassName="mb-3"
              />

              {/* Password Requirements Card */}
              {password.length > 0 && (
                <View
                  className="bg-gray-50 rounded-xl border border-gray-200"
                  style={{
                    padding: wp(4),
                    marginBottom: hp(2),
                  }}
                >
                  <Text
                    className="text-dark font-semibold"
                    style={{
                      fontSize: wp(4),
                      marginBottom: hp(1.5),
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {isRTL ? "متطلبات كلمة المرور:" : "Password Requirements:"}
                  </Text>

                  <RequirementItem
                    met={hasUpperCase}
                    text={
                      isRTL
                        ? "حرف كبير واحد على الأقل (A-Z)"
                        : "At least one uppercase letter (A-Z)"
                    }
                  />
                  <RequirementItem
                    met={hasLowerCase}
                    text={
                      isRTL
                        ? "حرف صغير واحد على الأقل (a-z)"
                        : "At least one lowercase letter (a-z)"
                    }
                  />
                  <RequirementItem
                    met={hasNumber}
                    text={
                      isRTL
                        ? "رقم واحد على الأقل (0-9)"
                        : "At least one number (0-9)"
                    }
                  />
                  <RequirementItem
                    met={passwordsMatch}
                    text={isRTL ? "كلمات المرور متطابقة" : "Passwords match"}
                  />
                </View>
              )}

              {/* Terms & Conditions */}
              <TouchableOpacity
                onPress={() => setAgreeTerms(!agreeTerms)}
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  marginLeft: 20,
                  marginTop: 10,
                  marginBottom: hp(1),
                }}
              >
                <View
                  className={`rounded border-2 items-center justify-center ${
                    agreeTerms ? "bg-primary border-primary" : "border-gray-300"
                  }`}
                  style={{
                    width: wp(5),
                    height: wp(5),
                    [isRTL ? "marginLeft" : "marginRight"]: wp(3),
                  }}
                >
                  {agreeTerms && (
                    <Text
                      className="text-white font-bold"
                      style={{ fontSize: wp(3) }}
                    >
                      ✓
                    </Text>
                  )}
                </View>
                <Text
                  className="flex-1 text-gray-600"
                  style={{
                    fontSize: wp(3.5),
                    lineHeight: wp(5),
                    textAlign: isRTL ? "right" : "left",
                  }}
                >
                  {t("auth.byCreatingAccount")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Signup Button */}
            <View style={{ marginBottom: hp(3) }}>
              <Button
                title={t("auth.signUp")}
                onPress={handleSignup}
                loading={loading}
                size="lg"
                className="w-full"
              />
            </View>

            {/* Login Link */}
            <View
              className="flex-row items-center justify-center"
              style={{ paddingBottom: hp(2) }}
            >
              <Text className="text-gray-600" style={{ fontSize: wp(4) }}>
                {t("auth.alreadyMember")}{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
                <Text
                  className="text-primary font-bold"
                  style={{ fontSize: wp(4) }}
                >
                  {t("auth.logIn")}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
