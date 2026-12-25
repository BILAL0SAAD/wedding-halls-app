import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");
const wp = (percentage: number) => (width * percentage) / 100;

export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const categories = [
    {
      id: 1,
      name: isRTL ? "فاخرة" : "Luxury",
      icon: "diamond-outline",
      color: "#FBC9D2",
    },
    {
      id: 2,
      name: isRTL ? "اقتصادية" : "Budget",
      icon: "cash-outline",
      color: "#B37F9A",
    },
    {
      id: 3,
      name: isRTL ? "في الهواء الطلق" : "Outdoor",
      icon: "flower-outline",
      color: "#D4A5A5",
    },
    {
      id: 4,
      name: isRTL ? "عصرية" : "Modern",
      icon: "sparkles-outline",
      color: "#FBC9D2",
    },
  ];

  const featuredHalls = [
    {
      id: 1,
      name: "Grand Palace Hall",
      capacity: "500-800",
      price: "$5000",
      rating: 4.8,
      image: require("../../assets/images/outhall1.jpg"),
    },
    {
      id: 2,
      name: "Royal Garden",
      capacity: "300-500",
      price: "$3500",
      rating: 4.9,
      image: require("../../assets/images/hands.jpg"),
    },
    {
      id: 3,
      name: "Crystal Ballroom",
      capacity: "200-300",
      price: "$2500",
      rating: 4.7,
      image: require("../../assets/images/hands2.jpg"),
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View
          style={{
            paddingHorizontal: wp(6),
            paddingTop: 20,
            paddingBottom: 20,
          }}
        >
          <View className="flex-row items-center justify-between mb-2">
            <View>
              <Text className="text-gray-500 text-sm">
                {isRTL ? "مرحباً،" : "Hello,"}
              </Text>
              <Text className="text-dark text-2xl font-bold">
                {isRTL ? "ابحث عن قاعة أحلامك 💒" : "Find Your Dream Hall 💒"}
              </Text>
            </View>
            <TouchableOpacity
              className="bg-primary-light rounded-full"
              style={{
                width: 48,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#FBC9D2"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={{ paddingHorizontal: wp(6), marginBottom: 24 }}>
          <TouchableOpacity
            className="bg-gray-50 rounded-2xl flex-row items-center"
            style={{
              paddingHorizontal: 16,
              paddingVertical: 14,
              borderWidth: 1,
              borderColor: "#E5E7EB",
            }}
          >
            <Ionicons name="search" size={22} color="#9CA3AF" />
            <Text
              className="text-gray-400 flex-1"
              style={{
                fontSize: 15,
                [isRTL ? "marginRight" : "marginLeft"]: 12,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {isRTL ? "ابحث عن قاعات..." : "Search for halls..."}
            </Text>
            <Ionicons name="options-outline" size={22} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={{ marginBottom: 28 }}>
          <View
            style={{
              paddingHorizontal: wp(6),
              marginBottom: 16,
            }}
          >
            <Text className="text-dark text-xl font-bold">
              {isRTL ? "الفئات" : "Categories"}
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: wp(6),
              gap: 12,
            }}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                className="items-center"
                style={{
                  backgroundColor: category.color + "20",
                  paddingHorizontal: 20,
                  paddingVertical: 16,
                  borderRadius: 16,
                  minWidth: 100,
                }}
              >
                <Ionicons
                  name={category.icon as any}
                  size={28}
                  color={category.color}
                />
                <Text
                  className="font-semibold mt-2"
                  style={{ color: category.color, fontSize: 13 }}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Halls */}
        <View style={{ paddingHorizontal: wp(6) }}>
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-dark text-xl font-bold">
              {isRTL ? "القاعات المميزة" : "Featured Halls"}
            </Text>
            <TouchableOpacity>
              <Text className="text-primary text-sm font-semibold">
                {isRTL ? "عرض الكل" : "See All"}
              </Text>
            </TouchableOpacity>
          </View>

          {featuredHalls.map((hall) => (
            <TouchableOpacity
              key={hall.id}
              className="mb-5"
              style={{
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.08,
                shadowRadius: 12,
                elevation: 5,
              }}
            >
              <Image
                source={hall.image}
                style={{
                  width: "100%",
                  height: 200,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                }}
                resizeMode="cover"
              />

              {/* Badge */}
              <View
                className="absolute top-3 bg-white rounded-full flex-row items-center"
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  [isRTL ? "right" : "left"]: 12,
                }}
              >
                <Ionicons name="star" size={14} color="#FBC9D2" />
                <Text className="text-dark font-bold text-xs ml-1">
                  {hall.rating}
                </Text>
              </View>

              <View style={{ padding: 16 }}>
                <Text
                  className="text-dark text-lg font-bold mb-2"
                  style={{ textAlign: isRTL ? "right" : "left" }}
                >
                  {hall.name}
                </Text>

                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Ionicons name="people-outline" size={18} color="#9CA3AF" />
                    <Text className="text-gray-600 text-sm ml-1">
                      {hall.capacity} {isRTL ? "ضيف" : "guests"}
                    </Text>
                  </View>

                  <Text className="text-primary text-lg font-bold">
                    {hall.price}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
