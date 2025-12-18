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
  original_title: string;
  overview: string;
  backdrop_path: string;
  vote_average?: number;
  release_date?: string;
}

const MovieCard = ({
  id,
  original_title,
  overview,
  backdrop_path,
  vote_average,
  release_date,
}: Props) => {
  const { semanticColors } = useColorTheme();
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableHighlight
        style={{
          width: "30%",
          paddingBottom: 12,
        }}
      >
        <View
          style={[
            {
              position: "relative",
              width: "100%",
              display: "flex",
              gap: 4,
              overflow: "hidden",
            },
          ]}
        >
          <Image
            source={{
              uri: `${process.env.EXPO_PUBLIC_IMAGE_URL}${backdrop_path}`,
            }}
            style={{
              width: "100%",
              aspectRatio: 3 / 4,
              objectFit: "cover",
              borderRadius: 12,
            }}
          />
          {vote_average && (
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
          )}
          <View>
            <Text
              style={[
                textStyles.labelMedium,
                {
                  fontWeight: 700,
                },
              ]}
              numberOfLines={1}
            >
              {original_title}
            </Text>
            {release_date && (
              <Text
                style={[
                  textStyles.labelSmall,
                  {
                    color: semanticColors.textOnSurfaceSecondary,
                    fontStyle: "italic",
                  },
                ]}
              >
                {new Date(release_date).getFullYear()}
              </Text>
            )}

            <Text
              style={[
                {
                  color: semanticColors.textOnSurfaceSecondary,
                },
              ]}
              numberOfLines={2}
            >
              {overview}
            </Text>
          </View>
        </View>
      </TouchableHighlight>
    </Link>
  );
};

export default MovieCard;
