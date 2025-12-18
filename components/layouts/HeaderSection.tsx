import { useColorTheme } from "@/context/ColorThemeContext";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { Bell, Search } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

export const HeaderSection = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const { semanticColors } = useColorTheme();

  return (
    <View style={[layoutStyles.rowSpaceBetween]}>
      <View>
        <Text style={[textStyles.headingLarge]}>{title}</Text>
        <Text
          style={[
            textStyles.bodySmall,
            { color: semanticColors.textOnSurfaceSecondary },
          ]}
        >
          {description}
        </Text>
      </View>
      <View style={[layoutStyles.rowVerticalCenter, { gap: 12 }]}>
        <TouchableOpacity
          style={[
            layoutStyles.allCenter,
            { padding: 8, backgroundColor: "white", borderRadius: 20 },
          ]}
        >
          <Bell width={20} height={20} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            layoutStyles.allCenter,
            { padding: 8, backgroundColor: "white", borderRadius: 20 },
          ]}
        >
          <Search width={20} height={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
