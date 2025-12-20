import { useColorTheme } from "@/context/ColorThemeContext";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { Image } from "expo-image";
import React from "react";
import { Text, useWindowDimensions, View } from "react-native";

interface Props {
  title: string;
  description: string;
  imageSrc: string;
}

const OnboardingItem = ({ title, description, imageSrc }: Props) => {
  const { width } = useWindowDimensions();
  const { semanticColors } = useColorTheme();
  return (
    <View
      style={[
        layoutStyles.startColumn,
        {
          width,
          flex: 1,
          alignItems: "center",
          gap: 32,
          padding: 12,
        },
      ]}
    >
      <View
        style={[
          layoutStyles.center,
          {
            width: "100%",
            aspectRatio: 3 / 4,
          },
        ]}
      >
        <Image
          source={imageSrc}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 24,
            justifyContent: "center",
          }}
          contentFit="cover"
        />
      </View>
      <View
        style={[
          layoutStyles.centerColumn,
          {
            flex: 0.3,
            gap: 2,
          },
        ]}
      >
        <Text style={[textStyles.headingLarge]}>{title}</Text>
        <Text
          style={[
            textStyles.bodyMedium,
            {
              color: semanticColors.textOnSurfaceSecondary,
              textAlign: "center",
            },
          ]}
        >
          {description}
        </Text>
      </View>
    </View>
  );
};

export default OnboardingItem;
