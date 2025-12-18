import { useColorTheme } from "@/context/ColorThemeContext";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Star } from "lucide-react-native";
import React from "react";
import { Text, TouchableHighlight, View } from "react-native";

interface Props {
  id: number;
  trendingNumber: number;
  original_title: string;
  overview: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
}

const TrendingCard = (props: Props) => {
  const {
    id,
    original_title,
    overview,
    backdrop_path,
    vote_average,
    release_date,
    trendingNumber,
  } = props;
  const { semanticColors } = useColorTheme();
  return (
    <Link asChild href={`/movie/${id}`}>
      <TouchableHighlight
        style={{
          width: 124,
          height: 80,
          position: "relative",
          borderRadius: 12,
          overflow: "hidden",
          minHeight: 200,
        }}
      >
        <View
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
          }}
        >
          <View
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 10,
              backgroundColor: "rgba(0,0,0,0.4)",
              padding: 12,
              justifyContent: "flex-end",
            }}
          >
            <View
              style={[
                layoutStyles.rowVerticalCenter,
                {
                  position: "absolute",
                  top: 4,
                  right: 4,
                  gap: 4,
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  backgroundColor: semanticColors.textOnPrimarySecondary,
                  borderRadius: 24,
                },
              ]}
            >
              <Star
                width={16}
                height={16}
                fill={semanticColors.linearYellowDark}
                strokeOpacity={0}
              />
              <Text
                style={[
                  textStyles.labelSmall,
                  {
                    fontWeight: "800",
                  },
                ]}
              >
                {Math.round(vote_average / 2)}
              </Text>
            </View>
            <Text
              style={[
                {
                  color: "white",
                  fontSize: 56,
                  fontWeight: 800,
                },
              ]}
            >
              {trendingNumber}
            </Text>
            <Text
              style={[
                textStyles.labelMedium,
                {
                  fontWeight: "700",
                  color: "white",
                },
              ]}
            >
              {original_title ?? "No Title"}
            </Text>
            <Text
              style={[
                textStyles.labelSmall,
                {
                  color: "white",
                  fontStyle: "italic",
                },
              ]}
            >
              {release_date
                ? new Date(release_date).getFullYear()
                : new Date().getFullYear()}
            </Text>
          </View>
          <View
            style={{
              width: "100%",
              height: "100%",
            }}
          >
            <Image
              source={{
                uri: `${process.env.EXPO_PUBLIC_IMAGE_URL}${backdrop_path}`,
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </View>
        </View>
      </TouchableHighlight>
    </Link>
  );
};

export default TrendingCard;
