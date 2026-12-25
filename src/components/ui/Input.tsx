import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from "react-native";
import { Mail, Lock, User, Phone, Eye, EyeOff } from "lucide-react-native";
import { theme } from "@/config/theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: "email" | "password" | "user" | "phone";
  containerClassName?: string;
}

const IconMap = {
  email: Mail,
  password: Lock,
  user: User,
  phone: Phone,
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  containerClassName = "",
  secureTextEntry,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const Icon = icon ? IconMap[icon] : null;

  const isPassword = secureTextEntry || icon === "password";
  const shouldSecure = isPassword && !showPassword;

  return (
    <View className={`w-full ${containerClassName}`}>
      {label && (
        <Text className="text-dark text-sm font-medium mb-2">{label}</Text>
      )}

      <View className="relative">
        <View
          className={`
            flex-row items-center
            bg-gray-50 rounded-xl px-4 py-3
            border ${error ? "border-error" : "border-gray-200"}
          `}
        >
          {Icon && (
            <Icon
              size={20}
              color={error ? theme.colors.error : theme.colors.gray400}
              style={{ marginRight: 12 }}
            />
          )}

          <TextInput
            className="flex-1 text-dark text-base"
            placeholderTextColor={theme.colors.gray400}
            secureTextEntry={shouldSecure}
            {...props}
          />

          {isPassword && (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              className="ml-2"
            >
              {showPassword ? (
                <EyeOff size={20} color={theme.colors.gray400} />
              ) : (
                <Eye size={20} color={theme.colors.gray400} />
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {error && <Text className="text-error text-xs mt-1 ml-1">{error}</Text>}
    </View>
  );
};
