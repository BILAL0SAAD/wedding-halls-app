import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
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

export default function ResetPasswordScreen() {
  const { t, i18n } = useTranslation();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const isRTL = i18n.language === "ar";

  // Password validation
  const hasUpperCase = /[A-Z]/.test(newPassword);
  const hasLowerCase = /[a-z]/.test(newPassword);
  const hasNumber = /[0-9]/.test(newPassword);
  const passwordsMatch =
    newPassword === confirmPassword && newPassword.length > 0;

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResetPassword = async () => {
    const verificationCode = code.join("");
    if (verificationCode.length !== 6) {
      Alert.alert(
        isRTL ? "خطأ" : "Error",
        isRTL
          ? "يرجى إدخال الرمز المكون من 6 أرقام"
          : "Please enter the 6-digit code"
      );
      return;
    }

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

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        isRTL ? "نجاح!" : "Success!",
        isRTL
          ? "تم تغيير كلمة المرور بنجاح"
          : "Password has been reset successfully",
        [
          {
            text: "OK",
            onPress: () => router.replace("/(auth)/login"),
          },
        ]
      );
    }, 1500);
  };

  const handleResend = () => {
    Alert.alert(
      isRTL ? "تم إرسال الرمز" : "Code Sent",
      isRTL
        ? "تم إرسال رمز جديد إلى رقم هاتفك"
        : "A new code has been sent to your phone"
    );
    setCode(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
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
              onPress={() => router.replace("/(auth)/forgot-password")}
              className="mb-4"
              style={{
                width: wp(10),
                height: wp(10),
                borderRadius: wp(5),
                backgroundColor: "#F3F4F6",
                alignItems: "center",
                justifyContent: "center",
                alignSelf: isRTL ? "flex-end" : "flex-start", // ← Moves left/right
              }}
            >
              <Ionicons
                name={isRTL ? "arrow-forward" : "arrow-back"}
                size={wp(5)}
                color="#4A4A4A"
              />
            </TouchableOpacity>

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
                {isRTL ? "إعادة تعيين كلمة المرور" : "Reset Password"}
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
                  ? "أدخل الرمز المكون من 6 أرقام المرسل إلى رقم هاتفك وكلمة المرور الجديدة"
                  : "Enter the 6-digit code sent to your phone and your new password"}
              </Text>
            </View>

            {/* Code Input */}
            <View style={{ marginBottom: hp(2) }}>
              <Text
                className="text-dark font-semibold"
                style={{
                  fontSize: wp(4),
                  marginBottom: hp(1.5),
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                {isRTL ? "رمز التحقق" : "Verification Code"}
              </Text>
              <View
                className="flex-row justify-between"
                style={{ marginBottom: hp(2) }}
              >
                {code.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => {
                      inputRefs.current[index] = ref;
                    }}
                    className={`rounded-xl text-center text-2xl font-bold ${
                      digit
                        ? "bg-primary text-white border-2 border-primary"
                        : "bg-gray-50 text-dark border-2 border-gray-200"
                    }`}
                    style={{
                      width: wp(13),
                      height: wp(13),
                    }}
                    maxLength={1}
                    keyboardType="number-pad"
                    value={digit}
                    onChangeText={(text) => handleCodeChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                  />
                ))}
              </View>

              {/* Resend Code */}
              <View className="flex-row items-center justify-center">
                <Text className="text-gray-600" style={{ fontSize: wp(3.5) }}>
                  {isRTL ? "لم تستلم الرمز؟ " : "Didn't receive code? "}
                </Text>
                <TouchableOpacity onPress={handleResend}>
                  <Text
                    className="text-primary font-semibold"
                    style={{ fontSize: wp(3.5) }}
                  >
                    {isRTL ? "إعادة الإرسال" : "Resend"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* New Password */}
            <View style={{ marginBottom: hp(2) }}>
              <Input
                icon="password"
                placeholder={isRTL ? "كلمة المرور الجديدة" : "New Password"}
                value={newPassword}
                onChangeText={setNewPassword}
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

              {/* Password Requirements */}
              {newPassword.length > 0 && (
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
            </View>

            {/* Reset Button */}
            <View style={{ marginBottom: hp(3) }}>
              <Button
                title={isRTL ? "إعادة تعيين كلمة المرور" : "Reset Password"}
                onPress={handleResetPassword}
                loading={loading}
                size="lg"
                className="w-full"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
