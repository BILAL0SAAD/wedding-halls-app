import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Heart, MapPin, Star, Users } from "lucide-react-native";
import { useTranslation } from "react-i18next";
import { theme } from "@/config/theme";
import { useAppStore } from "@/store/useAppStore";
import type { Hall } from "@/types/hall";

interface HallCardProps {
  hall: Hall;
  onPress: () => void;
}

export const HallCard: React.FC<HallCardProps> = ({ hall, onPress }) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const favorited = favorites.includes(hall.id);

  const name = isRTL ? hall.nameAr : hall.name;
  const city = isRTL ? hall.cityAr : hall.city;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      className="mb-4 overflow-hidden rounded-2xl bg-white"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <View className="relative">
        <Image
          source={hall.image}
          style={{ width: "100%", height: 176 }}
          resizeMode="cover"
        />

        <TouchableOpacity
          onPress={() => toggleFavorite(hall.id)}
          hitSlop={10}
          className="absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-white/90"
        >
          <Heart
            size={18}
            color={favorited ? theme.colors.primary : theme.colors.gray500}
            fill={favorited ? theme.colors.primary : "none"}
            strokeWidth={2}
          />
        </TouchableOpacity>

        <View className="absolute bottom-3 left-3 flex-row items-center rounded-full bg-white/90 px-2.5 py-1">
          <Star size={13} color={theme.colors.warning} fill={theme.colors.warning} />
          <Text className="ml-1 text-xs font-semibold text-dark">
            {hall.rating.toFixed(1)}
          </Text>
          <Text className="ml-1 text-xs text-gray-500">
            ({hall.reviewCount})
          </Text>
        </View>
      </View>

      <View className="p-4" style={{ direction: isRTL ? "rtl" : "ltr" }}>
        <Text
          className="text-base font-bold text-dark"
          style={{ textAlign: isRTL ? "right" : "left" }}
          numberOfLines={1}
        >
          {name}
        </Text>

        <View
          className="mt-1.5 flex-row items-center"
          style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
        >
          <MapPin size={14} color={theme.colors.gray400} />
          <Text className="mx-1 text-sm text-gray-500">{city}</Text>
          <Text className="text-gray-300">·</Text>
          <Users size={14} color={theme.colors.gray400} />
          <Text className="mx-1 text-sm text-gray-500">
            {hall.capacity.min}–{hall.capacity.max}
          </Text>
        </View>

        <View
          className="mt-3 flex-row items-baseline"
          style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
        >
          <Text className="text-lg font-bold text-accent">
            ${hall.price.toLocaleString()}
          </Text>
          <Text className="mx-1 text-xs text-gray-400">/ event</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
