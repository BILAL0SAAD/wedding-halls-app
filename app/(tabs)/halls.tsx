import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Search, SlidersHorizontal, X } from "lucide-react-native";
import { HallCard } from "@/components/halls/HallCard";
import { HALLS } from "@/data/halls";
import { theme } from "@/config/theme";
import type { HallCategory } from "@/types/hall";

type SortKey = "recommended" | "priceLow" | "priceHigh" | "rating";

const CATEGORIES: { key: HallCategory | "all"; labelKey: string }[] = [
  { key: "all", labelKey: "halls.categories.all" },
  { key: "luxury", labelKey: "halls.categories.luxury" },
  { key: "outdoor", labelKey: "halls.categories.outdoor" },
  { key: "modern", labelKey: "halls.categories.modern" },
  { key: "budget", labelKey: "halls.categories.budget" },
];

const SORTS: { key: SortKey; labelKey: string }[] = [
  { key: "recommended", labelKey: "halls.sort.recommended" },
  { key: "priceLow", labelKey: "halls.sort.priceLow" },
  { key: "priceHigh", labelKey: "halls.sort.priceHigh" },
  { key: "rating", labelKey: "halls.sort.rating" },
];

export default function HallsScreen() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HallCategory | "all">("all");
  const [sort, setSort] = useState<SortKey>("recommended");
  const [showSort, setShowSort] = useState(false);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    let list = HALLS.filter((hall) => {
      const matchesCategory = category === "all" || hall.category === category;
      if (!matchesCategory) return false;
      if (!needle) return true;
      return (
        hall.name.toLowerCase().includes(needle) ||
        hall.nameAr.includes(needle) ||
        hall.city.toLowerCase().includes(needle) ||
        hall.cityAr.includes(needle)
      );
    });

    switch (sort) {
      case "priceLow":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort(
          (a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount
        );
    }

    return list;
  }, [query, category, sort]);

  return (
    <SafeAreaView className="flex-1 bg-light" edges={["top"]}>
      <View className="px-5 pb-2 pt-3">
        <Text
          className="mb-3 text-2xl font-bold text-dark"
          style={{ textAlign: isRTL ? "right" : "left" }}
        >
          {t("halls.title")}
        </Text>

        {/* Search + sort */}
        <View
          className="flex-row items-center"
          style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
        >
          <View
            className="h-12 flex-1 flex-row items-center rounded-xl bg-white px-3"
            style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
          >
            <Search size={18} color={theme.colors.gray400} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t("halls.searchPlaceholder")}
              placeholderTextColor={theme.colors.gray400}
              className="mx-2 flex-1 text-base text-dark"
              style={{ textAlign: isRTL ? "right" : "left" }}
              returnKeyType="search"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery("")} hitSlop={10}>
                <X size={16} color={theme.colors.gray400} />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            onPress={() => setShowSort((v) => !v)}
            className="mx-2 h-12 w-12 items-center justify-center rounded-xl bg-white"
          >
            <SlidersHorizontal
              size={18}
              color={showSort ? theme.colors.primary : theme.colors.gray500}
            />
          </TouchableOpacity>
        </View>

        {/* Sort row */}
        {showSort && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mt-3"
          >
            {SORTS.map((option) => {
              const active = sort === option.key;
              return (
                <TouchableOpacity
                  key={option.key}
                  onPress={() => setSort(option.key)}
                  className={`mr-2 rounded-full px-4 py-2 ${
                    active ? "bg-accent" : "bg-white"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      active ? "text-white" : "text-gray-600"
                    }`}
                  >
                    {t(option.labelKey)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        )}

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-3"
        >
          {CATEGORIES.map((item) => {
            const active = category === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => setCategory(item.key)}
                className={`mr-2 rounded-full border px-4 py-2 ${
                  active
                    ? "border-primary bg-primary"
                    : "border-gray-200 bg-white"
                }`}
              >
                <Text
                  className={`text-sm font-medium ${
                    active ? "text-white" : "text-gray-600"
                  }`}
                >
                  {t(item.labelKey)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text
          className="mt-3 text-sm text-gray-500"
          style={{ textAlign: isRTL ? "right" : "left" }}
        >
          {t("halls.resultCount", { count: results.length })}
        </Text>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HallCard
            hall={item}
            onPress={() =>
              router.push({
                pathname: "/hall/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 110,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center pt-20">
            <Search size={40} color={theme.colors.gray300} />
            <Text className="mt-4 text-base font-semibold text-gray-500">
              {t("halls.emptyTitle")}
            </Text>
            <Text className="mt-1 px-10 text-center text-sm text-gray-400">
              {t("halls.emptyBody")}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
