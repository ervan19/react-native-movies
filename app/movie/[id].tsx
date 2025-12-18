import { useColorTheme } from "@/context/ColorThemeContext";
import { fetchMovies } from "@/lib/api";
import { textStyles } from "@/styles/text";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Heart, Star } from "lucide-react-native";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HEADER_HEIGHT = 400;

export default function MovieDetailScreen() {
  const { semanticColors } = useColorTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const movieDetail = useQuery({
    queryKey: ["movie-detail", id],
    queryFn: () =>
      fetchMovies({
        path: `/movie/${id}`,
      }),
  });

  if (movieDetail.isPending) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (movieDetail.isError || !movieDetail.data) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: semanticColors.textOnSurfacePrimary }}>
          Failed to load movie details
        </Text>
      </View>
    );
  }

  const movie = movieDetail.data;

  return (
    <View style={{ flex: 1, backgroundColor: semanticColors.surfaceBase }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={{ height: HEADER_HEIGHT, position: "relative" }}>
          <Image
            source={{
              uri: `${process.env.EXPO_PUBLIC_IMAGE_URL}${movie.backdrop_path}`,
            }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />

          {/* Floating Back & Favorite Buttons */}
          <SafeAreaView
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 16,
              paddingVertical: 16,
            }}
            edges={["top"]}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: "rgba(255,255,255,0.9)",
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <ArrowLeft width={24} height={24} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: "rgba(255,255,255,0.9)",
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <Heart width={24} height={24} color="#000" />
            </TouchableOpacity>
          </SafeAreaView>
        </View>

        <View
          style={{
            backgroundColor: semanticColors.surfaceBase,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            marginTop: -120,
            paddingTop: 24,
            paddingHorizontal: 20,
            paddingBottom: 40,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontSize: 28,
                fontWeight: "700",
                flex: 1,
                color: semanticColors.textOnSurfacePrimary,
              }}
            >
              {movie.title}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                backgroundColor: semanticColors.inputsSurfaceDefault,
              }}
            >
              <Star width={16} height={16} color="#FFB800" fill="#FFB800" />
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  color: semanticColors.textOnSurfacePrimary,
                }}
              >
                {movie.vote_average?.toFixed(1) || "N/A"}
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            {movie.release_date && (
              <>
                <Text
                  style={{
                    fontSize: 14,
                    color: semanticColors.textOnSurfaceSecondary,
                  }}
                >
                  {new Date(movie.release_date).getFullYear()}
                </Text>
                <Text style={{ color: semanticColors.textOnSurfaceSecondary }}>
                  •
                </Text>
              </>
            )}
            {movie.runtime && (
              <>
                <Text
                  style={{
                    fontSize: 14,
                    color: semanticColors.textOnSurfaceSecondary,
                  }}
                >
                  {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                </Text>
                <Text style={{ color: semanticColors.textOnSurfaceSecondary }}>
                  •
                </Text>
              </>
            )}
            {movie.genres && movie.genres.length > 0 && (
              <Text
                style={{
                  fontSize: 14,
                  color: semanticColors.textOnSurfaceSecondary,
                }}
              >
                {movie.genres.map((g: { name: string }) => g.name).join(", ")}
              </Text>
            )}
          </View>

          {movie.overview && (
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  marginBottom: 8,
                  color: semanticColors.textOnSurfacePrimary,
                }}
              >
                Overview
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  lineHeight: 22,
                  color: semanticColors.textOnSurfaceSecondary,
                }}
              >
                {movie.overview}
              </Text>
            </View>
          )}

          <View
            style={{
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 24,
              backgroundColor: semanticColors.statusSurfaceGreen,
            }}
          >
            <Text
              style={[
                textStyles.labelMedium,
                {
                  textAlign: "center",
                  fontWeight: "700",
                },
              ]}
            >
              {movie.tagline}
            </Text>
          </View>

          <View style={{ marginBottom: 24, paddingTop: 24 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                marginBottom: 12,
                color: semanticColors.textOnSurfacePrimary,
              }}
            >
              Production Companies
            </Text>

            {movieDetail.isPending ? (
              <ActivityIndicator />
            ) : movie.production_companies &&
              movie.production_companies.length > 0 ? (
              <FlatList
                data={movie.production_companies}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                scrollEnabled={false} // Disable FlatList scroll since parent ScrollView handles it
                columnWrapperStyle={{
                  gap: 12,
                  marginBottom: 12,
                }}
                contentContainerStyle={{
                  gap: 12,
                }}
                renderItem={({ item }) => (
                  <View
                    style={{
                      width: "30%",
                      alignItems: "center",
                      padding: 12,
                      backgroundColor: semanticColors.inputsSurfaceDefault,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: semanticColors.strokeDefault,
                    }}
                  >
                    {item.logo_path ? (
                      <View
                        style={{
                          width: "100%",
                          aspectRatio: 16 / 9,
                          marginBottom: 8,
                        }}
                      >
                        <Image
                          source={{
                            uri: `${process.env.EXPO_PUBLIC_IMAGE_URL}${item.logo_path}`,
                          }}
                          style={{
                            width: "100%",
                            height: "100%",
                          }}
                          contentFit="contain"
                        />
                      </View>
                    ) : (
                      <View
                        style={{
                          width: "100%",
                          aspectRatio: 16 / 9,
                          backgroundColor: semanticColors.strokeDefault,
                          borderRadius: 8,
                          marginBottom: 8,
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 12,
                            color: semanticColors.textOnSurfaceSecondary,
                          }}
                        >
                          No Logo
                        </Text>
                      </View>
                    )}
                    <Text
                      numberOfLines={2}
                      style={{
                        fontSize: 12,
                        textAlign: "center",
                        color: semanticColors.textOnSurfacePrimary,
                      }}
                    >
                      {item.name}
                    </Text>
                  </View>
                )}
              />
            ) : (
              <Text
                style={{
                  fontSize: 14,
                  color: semanticColors.textOnSurfaceSecondary,
                }}
              >
                No production companies listed
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
