import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import {
  CalendarDays,
  ChevronRight,
  Globe,
  Heart,
  LogOut,
  Settings,
  Trash2,
} from "lucide-react-native";
import { getHallById } from "@/data/halls";
import { useAppStore } from "@/store/useAppStore";
import { PACKAGES } from "@/types/hall";
import { theme } from "@/config/theme";

type Tab = "bookings" | "favorites";

export default function ProfileScreen() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const bookings = useAppStore((state) => state.bookings);
  const favorites = useAppStore((state) => state.favorites);
  const setBookingStatus = useAppStore((state) => state.setBookingStatus);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  const [tab, setTab] = useState<Tab>("bookings");

  const toggleLanguage = () => {
    i18n.changeLanguage(isRTL ? "en" : "ar");
  };

  const cancelBooking = (bookingId: string) => {
    Alert.alert(t("profile.cancelTitle"), t("profile.cancelBody"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("profile.cancelConfirm"),
        style: "destructive",
        onPress: () => setBookingStatus(bookingId, "cancelled"),
      },
    ]);
  };

  const favoriteHalls = favorites
    .map((id) => getHallById(id))
    .filter((hall): hall is NonNullable<typeof hall> => Boolean(hall));

  return (
    <SafeAreaView className="flex-1 bg-light" edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        {/* Header card */}
        <View className="px-5 pt-3">
          <View
            className="flex-row items-center rounded-2xl bg-white p-4"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <View className="h-16 w-16 items-center justify-center rounded-full bg-primary-light">
              <Text className="text-xl font-bold text-accent">B</Text>
            </View>
            <View className="mx-4 flex-1">
              <Text
                className="text-lg font-bold text-dark"
                style={{ textAlign: isRTL ? "right" : "left" }}
              >
                {t("profile.guestName")}
              </Text>
              <Text
                className="text-sm text-gray-500"
                style={{ textAlign: isRTL ? "right" : "left" }}
              >
                {t("profile.guestSubtitle")}
              </Text>
            </View>
          </View>

          {/* Stats */}
          <View
            className="mt-3 flex-row rounded-2xl bg-white p-4"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-accent">
                {bookings.filter((b) => b.status !== "cancelled").length}
              </Text>
              <Text className="mt-0.5 text-xs text-gray-500">
                {t("profile.activeBookings")}
              </Text>
            </View>
            <View className="w-px bg-gray-200" />
            <View className="flex-1 items-center">
              <Text className="text-xl font-bold text-accent">
                {favorites.length}
              </Text>
              <Text className="mt-0.5 text-xs text-gray-500">
                {t("profile.saved")}
              </Text>
            </View>
          </View>

          {/* Tabs */}
          <View
            className="mt-5 flex-row rounded-xl bg-white p-1"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            {(["bookings", "favorites"] as Tab[]).map((key) => {
              const active = tab === key;
              return (
                <TouchableOpacity
                  key={key}
                  onPress={() => setTab(key)}
                  className={`flex-1 items-center rounded-lg py-2.5 ${
                    active ? "bg-primary" : ""
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold ${
                      active ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {t(`profile.${key}`)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bookings */}
          {tab === "bookings" &&
            (bookings.length === 0 ? (
              <EmptyState
                icon={<CalendarDays size={36} color={theme.colors.gray300} />}
                title={t("profile.noBookingsTitle")}
                body={t("profile.noBookingsBody")}
              />
            ) : (
              bookings.map((booking) => {
                const hall = getHallById(booking.hallId);
                if (!hall) return null;
                const pkg = PACKAGES.find((p) => p.id === booking.packageId);
                const cancelled = booking.status === "cancelled";

                return (
                  <View
                    key={booking.id}
                    className="mt-3 overflow-hidden rounded-2xl bg-white"
                  >
                    <View
                      className="flex-row p-3"
                      style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
                    >
                      <Image
                        source={hall.image}
                        className="rounded-xl"
                        resizeMode="cover"
                        style={{
                          width: 80,
                          height: 80,
                          opacity: cancelled ? 0.45 : 1,
                        }}
                      />
                      <View className="mx-3 flex-1">
                        <Text
                          className="text-base font-bold text-dark"
                          style={{ textAlign: isRTL ? "right" : "left" }}
                          numberOfLines={1}
                        >
                          {isRTL ? hall.nameAr : hall.name}
                        </Text>
                        <Text
                          className="mt-1 text-xs text-gray-500"
                          style={{ textAlign: isRTL ? "right" : "left" }}
                        >
                          {format(new Date(booking.date), "EEEE, d MMM yyyy")}
                        </Text>
                        <Text
                          className="mt-0.5 text-xs text-gray-500"
                          style={{ textAlign: isRTL ? "right" : "left" }}
                        >
                          {booking.guests} {t("booking.guests")} ·{" "}
                          {isRTL ? pkg?.nameAr : pkg?.name}
                        </Text>
                        <View
                          className="mt-1.5 flex-row items-center justify-between"
                          style={{
                            flexDirection: isRTL ? "row-reverse" : "row",
                          }}
                        >
                          <Text className="text-sm font-bold text-accent">
                            ${booking.totalPrice.toLocaleString()}
                          </Text>
                          <View
                            className={`rounded-full px-2 py-0.5 ${
                              cancelled ? "bg-gray-100" : "bg-green-100"
                            }`}
                          >
                            <Text
                              className={`text-xs font-medium ${
                                cancelled ? "text-gray-500" : "text-success"
                              }`}
                            >
                              {t(`profile.status.${booking.status}`)}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </View>

                    {!cancelled && (
                      <TouchableOpacity
                        onPress={() => cancelBooking(booking.id)}
                        className="flex-row items-center justify-center border-t border-gray-100 py-2.5"
                        style={{
                          flexDirection: isRTL ? "row-reverse" : "row",
                        }}
                      >
                        <Trash2 size={14} color={theme.colors.error} />
                        <Text className="mx-1.5 text-sm font-medium text-error">
                          {t("profile.cancelBooking")}
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                );
              })
            ))}

          {/* Favorites */}
          {tab === "favorites" &&
            (favoriteHalls.length === 0 ? (
              <EmptyState
                icon={<Heart size={36} color={theme.colors.gray300} />}
                title={t("profile.noFavoritesTitle")}
                body={t("profile.noFavoritesBody")}
              />
            ) : (
              favoriteHalls.map((hall) => (
                <TouchableOpacity
                  key={hall.id}
                  onPress={() =>
                    router.push({
                      pathname: "/hall/[id]",
                      params: { id: hall.id },
                    })
                  }
                  className="mt-3 flex-row items-center rounded-2xl bg-white p-3"
                  style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
                >
                  <Image
                    source={hall.image}
                    className="rounded-xl"
                    style={{ width: 64, height: 64 }}
                    resizeMode="cover"
                  />
                  <View className="mx-3 flex-1">
                    <Text
                      className="text-base font-bold text-dark"
                      style={{ textAlign: isRTL ? "right" : "left" }}
                      numberOfLines={1}
                    >
                      {isRTL ? hall.nameAr : hall.name}
                    </Text>
                    <Text
                      className="mt-0.5 text-xs text-gray-500"
                      style={{ textAlign: isRTL ? "right" : "left" }}
                    >
                      {isRTL ? hall.cityAr : hall.city} · $
                      {hall.price.toLocaleString()}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => toggleFavorite(hall.id)}
                    hitSlop={10}
                  >
                    <Heart
                      size={20}
                      color={theme.colors.primary}
                      fill={theme.colors.primary}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))
            ))}

          {/* Settings */}
          <View className="mt-6 overflow-hidden rounded-2xl bg-white">
            <SettingsRow
              icon={<Globe size={18} color={theme.colors.accent} />}
              label={t("profile.language")}
              value={isRTL ? "العربية" : "English"}
              onPress={toggleLanguage}
              isRTL={isRTL}
            />
            <View className="h-px bg-gray-100" />
            <SettingsRow
              icon={<Settings size={18} color={theme.colors.accent} />}
              label={t("profile.settings")}
              onPress={() => {}}
              isRTL={isRTL}
            />
            <View className="h-px bg-gray-100" />
            <SettingsRow
              icon={<LogOut size={18} color={theme.colors.error} />}
              label={t("profile.logout")}
              onPress={() => router.replace("/(auth)/login")}
              isRTL={isRTL}
              danger
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function EmptyState({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <View className="mt-8 items-center">
      {icon}
      <Text className="mt-3 text-base font-semibold text-gray-500">{title}</Text>
      <Text className="mt-1 px-8 text-center text-sm text-gray-400">{body}</Text>
    </View>
  );
}

function SettingsRow({
  icon,
  label,
  value,
  onPress,
  isRTL,
  danger = false,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onPress: () => void;
  isRTL: boolean;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center px-4 py-4"
      style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
    >
      {icon}
      <Text
        className={`mx-3 flex-1 text-base ${
          danger ? "text-error" : "text-dark"
        }`}
        style={{ textAlign: isRTL ? "right" : "left" }}
      >
        {label}
      </Text>
      {value && <Text className="mx-2 text-sm text-gray-400">{value}</Text>}
      <ChevronRight
        size={18}
        color={theme.colors.gray300}
        style={{ transform: [{ scaleX: isRTL ? -1 : 1 }] }}
      />
    </TouchableOpacity>
  );
}
