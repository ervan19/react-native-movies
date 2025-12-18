import { useColorTheme } from "@/context/ColorThemeContext";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { ChevronRight, Clapperboard } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function GenreCard({
  id,
  name,
}: {
  id: string | number;
  name: string;
}) {
  const { semanticColors } = useColorTheme();

  return (
    <View
      style={[
        {
          padding: 12,
          backgroundColor: semanticColors.iconOnPrimary,
          borderRadius: 12,
          gap: 8,
          width: "48%",
          display: "flex",
          alignItems: "flex-start",
        },
      ]}
    >
      <View
        style={[
          layoutStyles.allCenter,
          {
            padding: 4,
            borderRadius: 50,
            backgroundColor: semanticColors.statusSurfaceGreen,
          },
        ]}
      >
        <Clapperboard width={20} height={20} />
      </View>
      <View
        style={[
          layoutStyles.rowSpaceBetween,
          {
            width: "100%",
          },
        ]}
      >
        <Text style={[textStyles.labelSmall]}>{name}</Text>
        <TouchableOpacity
          style={[
            {
              width: 20,
              height: 20,
              padding: 4,
              borderRadius: 40,
              backgroundColor: semanticColors.iconBrand,
              display: "contents",
            },
          ]}
        >
          <ChevronRight
            width={20}
            height={20}
            color={semanticColors.buttonTextButtonContentsDefault}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
