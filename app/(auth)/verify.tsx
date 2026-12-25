import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/ui/Button";

export default function VerifyScreen() {
  const { t } = useTranslation();
  const [code, setCode] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const verificationCode = code.join("");
    if (verificationCode.length !== 4) {
      alert("Please enter complete code");
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.replace("/welcome");
    }, 1500);
  };

  const handleResend = () => {
    setCode(["", "", "", ""]);
    inputRefs.current[0]?.focus();
    // In production, call resend API
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 px-6 pt-8">
            {/* Back Button */}
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-8"
            >
              <Text className="text-dark text-lg">←</Text>
            </TouchableOpacity>

            {/* Header */}
            <View className="mb-12">
              <Text className="text-3xl font-bold text-dark mb-4">
                {t("auth.verification")}
              </Text>
              <Text className="text-gray-600 text-base leading-6">
                {t("auth.verificationMessage")}{" "}
                <Text className="text-dark font-semibold">
                  example@email.com
                </Text>
              </Text>
            </View>

            {/* OTP Input */}
            <View className="flex-row justify-between mb-8">
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  className={`w-16 h-16 rounded-xl text-center text-2xl font-bold ${
                    digit
                      ? "bg-primary text-white border-2 border-primary"
                      : "bg-gray-50 text-dark border-2 border-gray-200"
                  }`}
                  maxLength={1}
                  keyboardType="number-pad"
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                />
              ))}
            </View>

            {/* Verify Button */}
            <Button
              title={t("auth.verify")}
              onPress={handleVerify}
              loading={loading}
              size="lg"
              className="w-full mb-6"
            />

            {/* Resend Code */}
            <View className="flex-row items-center justify-center">
              <Text className="text-gray-600 text-sm">
                {t("auth.didNotReceiveCode")}{" "}
              </Text>
              <TouchableOpacity onPress={handleResend}>
                <Text className="text-primary text-sm font-semibold">
                  {t("auth.resendAgain")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Timer (optional) */}
            <Text className="text-center text-gray-400 text-xs mt-4">
              Resend code in 00:58
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
