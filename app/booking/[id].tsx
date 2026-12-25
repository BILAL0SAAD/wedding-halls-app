import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { addDays, format } from "date-fns";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react-native";
import { Button } from "@/components/ui/Button";
import { getHallById } from "@/data/halls";
import { useAppStore } from "@/store/useAppStore";
import { PACKAGES, type PackageId } from "@/types/hall";
import { theme } from "@/config/theme";

/** Number of selectable days offered from tomorrow onward. */
const DAYS_AHEAD = 30;

export default function BookingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const hall = getHallById(String(id));
  const addBooking = useAppStore((state) => state.addBooking);

  const dates = useMemo(
    () =>
      Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(new Date(), i + 1)),
    []
  );

  const [selectedDate, setSelectedDate] = useState<Date>(dates[0]);
  const [guests, setGuests] = useState(hall ? hall.capacity.min : 100);
  const [packageId, setPackageId] = useState<PackageId>("standard");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!hall) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-base text-gray-500">{t("halls.notFound")}</Text>
      </SafeAreaView>
    );
  }

  const chosenPackage =
    PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[0];

  const basePrice = hall.price;
  const packageExtra = Math.round(basePrice * (chosenPackage.multiplier - 1));
  const serviceFee = Math.round(basePrice * 0.05);
  const total = basePrice + packageExtra + serviceFee;

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  const adjustGuests = (delta: number) => {
    setGuests((current) => {
      const next = current + delta;
      if (next < hall.capacity.min) return hall.capacity.min;
      if (next > hall.capacity.max) return hall.capacity.max;
      return next;
    });
  };

  const confirm = () => {
    setSubmitting(true);
    const booking = addBooking({
      hallId: hall.id,
      date: selectedDate.toISOString(),
      guests,
      packageId,
      totalPrice: total,
      notes: notes.trim() || undefined,
    });
    setSubmitting(false);

    Alert.alert(
      t("booking.confirmedTitle"),
      t("booking.confirmedBody", {
        hall: isRTL ? hall.nameAr : hall.name,
        date: format(selectedDate, "d MMM yyyy"),
        ref: booking.id.slice(0, 8).toUpperCase(),
      }),
      [{ text: t("common.ok"), onPress: () => router.replace("/(tabs)/profile") }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-light" edges={["top"]}>
      {/* Header */}
      <View
        className="flex-row items-center px-5 pb-3 pt-2"
        style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
      >
        <TouchableOpacity onPress={() => router.back()} hitSlop={10}>
          <BackIcon size={22} color={theme.colors.dark} />
        </TouchableOpacity>
        <Text className="mx-3 text-lg font-bold text-dark">
          {t("booking.title")}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <View className="px-5">
          <Text
            className="text-sm text-gray-500"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {isRTL ? hall.nameAr : hall.name} · {isRTL ? hall.cityAr : hall.city}
          </Text>

          {/* Date */}
          <Text
            className="mt-5 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("booking.selectDate")}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-3"
          >
            {dates.map((date) => {
              const active =
                format(date, "yyyy-MM-dd") ===
                format(selectedDate, "yyyy-MM-dd");
              return (
                <TouchableOpacity
                  key={date.toISOString()}
                  onPress={() => setSelectedDate(date)}
                  className={`mr-2 h-20 w-16 items-center justify-center rounded-xl ${
                    active ? "bg-accent" : "bg-white"
                  }`}
                >
                  <Text
                    className={`text-xs ${
                      active ? "text-white/80" : "text-gray-400"
                    }`}
                  >
                    {format(date, "EEE")}
                  </Text>
                  <Text
                    className={`text-lg font-bold ${
                      active ? "text-white" : "text-dark"
                    }`}
                  >
                    {format(date, "d")}
                  </Text>
                  <Text
                    className={`text-xs ${
                      active ? "text-white/80" : "text-gray-400"
                    }`}
                  >
                    {format(date, "MMM")}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Guests */}
          <Text
            className="mt-6 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("booking.guests")}
          </Text>
          <View
            className="mt-3 flex-row items-center justify-between rounded-xl bg-white px-4 py-3"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <TouchableOpacity
              onPress={() => adjustGuests(-10)}
              className="h-10 w-10 items-center justify-center rounded-full bg-light"
            >
              <Minus size={18} color={theme.colors.accent} />
            </TouchableOpacity>

            <View className="items-center">
              <Text className="text-xl font-bold text-dark">{guests}</Text>
              <Text className="text-xs text-gray-400">
                {hall.capacity.min}–{hall.capacity.max}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => adjustGuests(10)}
              className="h-10 w-10 items-center justify-center rounded-full bg-light"
            >
              <Plus size={18} color={theme.colors.accent} />
            </TouchableOpacity>
          </View>

          {/* Packages */}
          <Text
            className="mt-6 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("booking.package")}
          </Text>
          {PACKAGES.map((pkg) => {
            const active = pkg.id === packageId;
            const includes = isRTL ? pkg.includesAr : pkg.includes;
            return (
              <TouchableOpacity
                key={pkg.id}
                onPress={() => setPackageId(pkg.id)}
                className={`mt-3 rounded-2xl border-2 bg-white p-4 ${
                  active ? "border-primary" : "border-transparent"
                }`}
              >
                <View
                  className="flex-row items-center justify-between"
                  style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
                >
                  <Text className="text-base font-bold text-dark">
                    {isRTL ? pkg.nameAr : pkg.name}
                  </Text>
                  <Text className="text-base font-bold text-accent">
                    ${Math.round(hall.price * pkg.multiplier).toLocaleString()}
                  </Text>
                </View>
                <View className="mt-2">
                  {includes.map((line) => (
                    <View
                      key={line}
                      className="mt-1 flex-row items-center"
                      style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
                    >
                      <Check size={14} color={theme.colors.success} />
                      <Text className="mx-2 text-sm text-gray-600">{line}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Notes */}
          <Text
            className="mt-6 text-base font-bold text-dark"
            style={{ textAlign: isRTL ? "right" : "left" }}
          >
            {t("booking.notes")}
          </Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder={t("booking.notesPlaceholder")}
            placeholderTextColor={theme.colors.gray400}
            multiline
            numberOfLines={3}
            className="mt-3 rounded-xl bg-white p-4 text-base text-dark"
            style={{
              textAlign: isRTL ? "right" : "left",
              textAlignVertical: "top",
              minHeight: 90,
            }}
          />

          {/* Summary */}
          <View className="mt-6 rounded-2xl bg-white p-4">
            <SummaryRow
              label={t("booking.hallRental")}
              value={`$${basePrice.toLocaleString()}`}
              isRTL={isRTL}
            />
            <SummaryRow
              label={`${t("booking.package")} · ${
                isRTL ? chosenPackage.nameAr : chosenPackage.name
              }`}
              value={`$${packageExtra.toLocaleString()}`}
              isRTL={isRTL}
            />
            <SummaryRow
              label={t("booking.serviceFee")}
              value={`$${serviceFee.toLocaleString()}`}
              isRTL={isRTL}
            />
            <View className="my-2 h-px bg-gray-100" />
            <SummaryRow
              label={t("booking.total")}
              value={`$${total.toLocaleString()}`}
              isRTL={isRTL}
              bold
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <SafeAreaView edges={["bottom"]} className="absolute bottom-0 w-full bg-white">
        <View className="border-t border-gray-100 px-5 py-4">
          <Button
            title={t("booking.confirm")}
            onPress={confirm}
            loading={submitting}
            size="lg"
          />
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
}

function SummaryRow({
  label,
  value,
  isRTL,
  bold = false,
}: {
  label: string;
  value: string;
  isRTL: boolean;
  bold?: boolean;
}) {
  return (
    <View
      className="flex-row items-center justify-between py-1"
      style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
    >
      <Text
        className={`text-sm ${bold ? "font-bold text-dark" : "text-gray-500"}`}
      >
        {label}
      </Text>
      <Text
        className={`text-sm ${
          bold ? "text-base font-bold text-accent" : "font-medium text-dark"
        }`}
      >
        {value}
      </Text>
    </View>
  );
}
