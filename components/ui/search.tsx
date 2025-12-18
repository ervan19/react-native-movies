import { useColorTheme } from "@/context/ColorThemeContext";
import { Search } from "lucide-react-native";
import React from "react";
import { TextInput, View } from "react-native";

const SearchInput = ({
  search,
  onChangeSearch,
  onPress,
}: {
  search: string;
  onChangeSearch: (value: string) => void;
  onPress?: () => void;
}) => {
  const { semanticColors } = useColorTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        height: 48,
        borderWidth: 1,
        borderColor: semanticColors.strokeDefault,
        borderRadius: 50,
        paddingHorizontal: 16,
        backgroundColor: semanticColors.inputsSurfaceDefault,
      }}
    >
      <Search width={20} height={20} color={"#999"} />
      <TextInput
        placeholder="Search movies ..."
        placeholderTextColor={semanticColors.textOnSurfaceSecondary}
        style={{
          flex: 1,
          color: semanticColors.textOnSurfacePrimary,
          fontSize: 14,
          paddingVertical: 0,
        }}
        onChangeText={onChangeSearch}
        value={search}
        onPress={onPress}
      />
    </View>
  );
};

export default SearchInput;
