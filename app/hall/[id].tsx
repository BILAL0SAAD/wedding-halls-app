import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  MapPin,
  Star,
  Users,
} from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { getHallById } from "@/data/halls";
import { useAppStore } from "@/store/useAppStore";
import { theme } from "@/config/theme";

const { width } = Dimensions.get("window");

export default function HallDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const hall = getHallById(String(id));
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const [activeImage, setActiveImage] = useState(0);

  if (!hall) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-base text-gray-500">{t("halls.notFound")}</Text>
        <TouchableOpacity onPress={() => router.back()} className="mt-4">
          <Text className="font-semibold text-accent">{t("common.back")}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const favorited = favorites.includes(hall.id);
  const name = isRTL ? hall.nameAr : hall.name;
  const city = isRTL ? hall.cityAr : hall.city;
  const description = isRTL ? hall.descriptionAr : hall.description;
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Gallery */}
        <View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) =>
              setActiveImage(
                Math.round(e.nativeEvent.contentOffset.x / width)
              )
            }
          >
            {hall.gallery.map((img, index) => (
              <Image
                key={index}
                source={img}
                style={{ width, height: 300 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Dots */}
          <View className="absolute bottom-4 w-full flex-row justify-center">
            {hall.gallery.map((_, index) => (
              <View
                key={index}
                className={`mx-1 h-2 rounded-full ${
                  index === activeImage ? "w-5 bg-white" : "w-2 bg-white/60"
                }`}
              />
            ))}
          </View>

          <SafeAreaView
            edges={["top"]}
            className="absolute left-0 right-0 top-0"
          >
            <View
              className="flex-row items-center justify-between px-5 pt-2"
              style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
            >
              <TouchableOpacity
                onPress={() => router.back()}
                className="h-10 w-10 items-center justify-center rounded-full bg-white/90"
              >
                <BackIcon size={20} color={theme.colors.dark} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => toggleFavorite(hall.id)}
                className="h-10 w-10 items-center justify-center rounded-full bg-white/90"
              >
                <Heart
                  size={20}
                  color={favorited ? theme.colors.primary : theme.colors.dark}
                  fill={favorited ? theme.colors.primary : "none"}
                />
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>

        <View className="px-5 pt-5">
          <Text
            className="text-2xl font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {name}
          </Text>

          <View
            className="mt-2 flex-row items-center"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <Star size={16} color={theme.colors.warning} fill={theme.colors.warning} />
            <Text className="mx-1 text-sm font-semibold text-dark">
              {hall.rating.toFixed(1)}
            </Text>
            <Text className="text-sm text-gray-400">
              ({hall.reviewCount} {t("halls.reviews")})
            </Text>
          </View>

          {/* Facts */}
          <View
            className="mt-5 flex-row rounded-2xl bg-light p-4"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <View className="flex-1 items-center">
              <MapPin size={20} color={theme.colors.accent} />
              <Text className="mt-1.5 text-xs text-gray-500">
                {t("halls.location")}
              </Text>
              <Text className="text-sm font-semibold text-dark">{city}</Text>
            </View>
            <View className="w-px bg-gray-200" />
            <View className="flex-1 items-center">
              <Users size={20} color={theme.colors.accent} />
              <Text className="mt-1.5 text-xs text-gray-500">
                {t("halls.capacity")}
              </Text>
              <Text className="text-sm font-semibold text-dark">
                {hall.capacity.min}–{hall.capacity.max}
              </Text>
            </View>
            <View className="w-px bg-gray-200" />
            <View className="flex-1 items-center">
              <Star size={20} color={theme.colors.accent} />
              <Text className="mt-1.5 text-xs text-gray-500">
                {t("halls.category")}
              </Text>
              <Text className="text-sm font-semibold text-dark">
                {t(`halls.categories.${hall.category}`)}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text
            className="mt-6 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("halls.about")}
          </Text>
          <Text
            className="mt-2 text-sm leading-6 text-gray-600"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {description}
          </Text>

          {/* Amenities */}
          <Text
            className="mt-6 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("halls.amenities")}
          </Text>
          <View
            className="mt-3 flex-row flex-wrap"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            {hall.amenities.map((amenity) => (
              <View
                key={amenity}
                className="mb-2 mr-2 rounded-full bg-primary-light px-3 py-2"
              >
                <Text className="text-xs font-medium text-accent-dark">
                  {t(`halls.amenity.${amenity}`)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Sticky footer */}
      <SafeAreaView edges={["bottom"]} className="absolute bottom-0 w-full bg-white">
        <View
          className="flex-row items-center border-t border-gray-100 px-5 py-4"
          style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
        >
          <View className="flex-1">
            <Text className="text-xs text-gray-400">{t("halls.startingAt")}</Text>
            <Text className="text-xl font-bold text-accent">
              ${hall.price.toLocaleString()}
            </Text>
          </View>
          <Button
            title={t("halls.bookNow")}
            onPress={() =>
              router.push({
                pathname: "/booking/[id]",
                params: { id: hall.id },
              })
            }
            size="lg"
            className="flex-1"
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
