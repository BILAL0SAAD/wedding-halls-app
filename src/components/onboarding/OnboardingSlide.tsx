import React from "react";
import { View, Text, Image, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

interface OnboardingSlideProps {
  image: any;
  title: string;
  description: string;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  image,
  title,
  description,
}) => {
  return (
    <View className="flex-1 px-8" style={{ width }}>
      {/* Image Section - Fixed at top */}
      <View className="items-center pt-16 mb-8" style={{ width: width - 64 }}>
        <Image
          source={image}
          style={{
            width: width - 64,
            height: 384,
            borderRadius: 24,
          }}
          resizeMode="cover"
        />
      </View>

      {/* Text Section - Fixed height container */}
      <View className="items-center" style={{ minHeight: 200 }}>
        <Text className="text-3xl font-bold text-dark text-center mb-4">
          {title}
        </Text>
        <Text className="text-base text-gray-600 text-center leading-6">
          {description}
        </Text>
      </View>
    </View>
  );
};
