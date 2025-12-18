import MovieCard from "@/components/card/MovieCard";
import TrendingCard from "@/components/card/TrendingCard";
import PageLayout from "@/components/layouts/PageLayout";
import SearchInput from "@/components/ui/search";
import { fetchMovies } from "@/lib/api";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

export default function HomePage() {
  const router = useRouter();
  const [search, onChangeSearch] = React.useState("");

  const movies = useQuery({
    queryKey: ["discover-movies"],
    queryFn: () =>
      fetchMovies({
        path: "/discover/movie",
      }),
  });
  const trendingMovies = useQuery({
    queryKey: ["trending-movies"],
    queryFn: () =>
      fetchMovies({
        path: "/trending/all/week",
      }),
  });

  return (
    <PageLayout>
      <View
        style={{
          display: "flex",
          flex: 1,
          gap: 24,
        }}
      >
        <SearchInput
          search={search}
          onChangeSearch={onChangeSearch}
          onPress={() => {
            router.push("/(tabs)/search");
          }}
        />

        <View
          style={[
            layoutStyles.flexColumn,
            { gap: 12, backgroundColor: "transparent" },
          ]}
        >
          <Text
            style={[
              textStyles.headingLarge,
              {
                fontWeight: "800",
              },
            ]}
          >
            Trending This Week
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {trendingMovies.isPending ? (
              <ActivityIndicator />
            ) : (
              trendingMovies.data.results.map((item: any, index: number) => (
                <TrendingCard
                  key={item.id}
                  {...item}
                  trendingNumber={index + 1}
                />
              ))
            )}
          </ScrollView>
        </View>

        <View
          style={[
            layoutStyles.flexColumn,
            { gap: 12, backgroundColor: "transparent" },
          ]}
        >
          <Text
            style={[
              textStyles.headingLarge,
              {
                fontWeight: "800",
              },
            ]}
          >
            Discover Movies
          </Text>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
              paddingVertical: 8,
            }}
          >
            {movies.isPending ? (
              <ActivityIndicator />
            ) : (
              movies.data.results.map((item: any) => (
                <MovieCard key={item.id} {...item} />
              ))
            )}
          </ScrollView>
        </View>
      </View>
    </PageLayout>
  );
}
