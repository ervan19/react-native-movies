import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link, Tabs } from "expo-router";
import React from "react";
import { Pressable } from "react-native";

import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";
import { useColorTheme } from "@/context/ColorThemeContext";
import { House, Layers, Search, User } from "lucide-react-native";

// You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={20} style={{ marginBottom: 0 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { semanticColors } = useColorTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: useClientOnlyValue(false, false),
        tabBarStyle: {
          padding: 0,
          height: 56,
          borderRadius: 24,
          bottom: 12,
          marginHorizontal: 16,
          marginBottom: 16,
          shadowColor: "#b3cefc",
          shadowOpacity: 1,
          elevation: 2,
          shadowOffset: { width: 0, height: 4 },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        },
        tabBarItemStyle: {
          paddingVertical: 0,
          marginBottom: 0,
          marginTop: 0,
          flex: 1,
          height: 56,
          borderRadius: 100,
          overflow: "hidden",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <House color={color} strokeWidth={1.5} />,
          headerRight: () => (
            <Link href="/modal" asChild>
              <Pressable>
                {({ pressed }) => (
                  <FontAwesome
                    name="info-circle"
                    size={25}
                    color={Colors[colorScheme ?? "light"].text}
                    style={{ marginRight: 15, opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          ),
          tabBarActiveTintColor: "#ffffff",
          tabBarActiveBackgroundColor: semanticColors.iconBrand,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => <Search color={color} strokeWidth={1.5} />,
          tabBarActiveTintColor: "#ffffff",
          tabBarActiveBackgroundColor: semanticColors.iconBrand,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => <Layers color={color} strokeWidth={1.5} />,
          tabBarActiveTintColor: "#ffffff",
          tabBarActiveBackgroundColor: semanticColors.iconBrand,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <User color={color} strokeWidth={1.5} />,
          tabBarActiveTintColor: "#ffffff",
          tabBarActiveBackgroundColor: semanticColors.iconBrand,
        }}
      />
    </Tabs>
  );
}
