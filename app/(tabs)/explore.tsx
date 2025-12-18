import GenreCard from "@/components/card/GenreCard";
import { HeaderSection } from "@/components/layouts/HeaderSection";
import PageLayout from "@/components/layouts/PageLayout";
import { useColorTheme } from "@/context/ColorThemeContext";
import { fetchMovies } from "@/lib/api";
import { layoutStyles } from "@/styles/layout";
import { textStyles } from "@/styles/text";
import { useQuery } from "@tanstack/react-query";
import { Image } from "expo-image";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

const ExploreScreen = () => {
  const { semanticColors } = useColorTheme();

  const exploreMovie = useQuery({
    queryKey: ["movie-genres"],
    queryFn: () =>
      fetchMovies({
        path: "/genre/movie/list",
      }),
  });

  const trendingPeople = useQuery({
    queryKey: ["trending-peoples"],
    queryFn: () =>
      fetchMovies({
        path: "/trending/person/week",
      }),
  });

  const exploreTv = useQuery({
    queryKey: ["tv-genres"],
    queryFn: () => fetchMovies({ path: "/genre/tv/list" }),
  });

  return (
    <PageLayout showHeader={false}>
      <View
        style={[
          layoutStyles.flexColumn,
          {
            gap: 24,
            backgroundColor: "transparent",
          },
        ]}
      >
        <HeaderSection
          title="Find You Genre"
          description="Lorem ipsum color sit amet"
        />
        <View
          style={[
            layoutStyles.flexColumn,
            {
              gap: 12,
              backgroundColor: "transparent",
            },
          ]}
        >
          <Text style={[textStyles.labelLarge]}>Trending People</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <View style={{ width: 8 }} />}
            data={trendingPeople.isPending ? [] : trendingPeople.data.results}
            keyExtractor={(item) => item.id.toString()}
            ListEmptyComponent={
              trendingPeople.isPending ? <ActivityIndicator /> : null
            }
            renderItem={({ item, index }) => (
              <View
                key={index}
                style={[
                  layoutStyles.centerColumn,
                  {
                    gap: 3,
                  },
                ]}
              >
                <View
                  key={index}
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 100,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    source={{
                      uri: `${process.env.EXPO_PUBLIC_IMAGE_URL}${item.profile_path}`,
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </View>
                <Text style={[textStyles.labelXSmall]}>{item.name}</Text>
              </View>
            )}
          />
        </View>
        <View
          style={[
            layoutStyles.startColumn,
            {
              gap: 16,
            },
          ]}
        >
          <Text style={[textStyles.labelLarge]}>Movies Genres</Text>

          {exploreMovie.isPending ? (
            <ActivityIndicator />
          ) : exploreMovie.isError ? (
            <Text>Error: {exploreMovie.error?.message}</Text>
          ) : exploreMovie.data && exploreMovie.data.genres ? (
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              {exploreMovie.data.genres.map((item: any) => (
                <GenreCard key={item.id} {...item} />
              ))}
            </View>
          ) : (
            <Text>Tidak ada data</Text>
          )}
        </View>
        <View
          style={[
            layoutStyles.startColumn,
            {
              gap: 16,
            },
          ]}
        >
          <Text style={[textStyles.labelLarge]}>TV Shows Genres</Text>

          {exploreTv.isPending ? (
            <ActivityIndicator />
          ) : exploreTv.isError ? (
            <Text>Error: {exploreTv.error?.message}</Text>
          ) : exploreTv.data && exploreTv.data.genres ? (
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              {exploreTv.data.genres.map((item: any) => (
                <GenreCard key={item.id} {...item} />
              ))}
            </View>
          ) : (
            <Text>Tidak ada data</Text>
          )}
        </View>
      </View>
    </PageLayout>
  );
};

export default ExploreScreen;
