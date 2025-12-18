import { useColorTheme } from "@/context/ColorThemeContext";
import React, { ReactElement } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PageLayout({
  showHeader = true,
  children,
}: {
  showHeader?: boolean;
  children: ReactElement;
}) {
  const { semanticColors } = useColorTheme();
  return (
    <SafeAreaView
      style={{
        backgroundColor: semanticColors.surfaceBase,
        paddingHorizontal: 8,
        display: "flex",
        gap: 4,
        flex: 1,
      }}
    >
      {showHeader && (
        <View
          style={{
            padding: 12,
            display: "flex",
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 12,
            backgroundColor: "white",
            borderRadius: 16,
          }}
        >
          <View>
            <Text
              style={{
                fontSize: 14,
                color: semanticColors.textOnSurfaceSecondary,
              }}
            >
              Welcome Back,
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              Ervan Muhammad A
            </Text>
          </View>
          <TouchableOpacity>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 40 / 2,
                overflow: "hidden", // IMPORTANT
              }}
            >
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=987&auto=format&fit=crop",
                }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 40 / 2,
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
      )}
      <View style={{ flex: 1, height: "100%" }}>
        <ScrollView
          showsHorizontalScrollIndicator={false}
          style={{ flexGrow: 0, padding: 4 }}
        >
          {children}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
