import MovieCard from "@/components/card/MovieCard";
import SearchInput from "@/components/ui/search";
import { useColorTheme } from "@/context/ColorThemeContext";
import { fetchMovies } from "@/lib/api";
import { textStyles } from "@/styles/text";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SearchScreen = () => {
  const { semanticColors } = useColorTheme();
  const [search, onChangeSearch] = React.useState("");

  const movies = useQuery({
    queryKey: ["search-movies", search],
    queryFn: () =>
      fetchMovies({
        path: "/search/collection",
        params: {
          query: search,
        },
      }),
    // enabled: search.length > 0, // Only fetch when there's a search query
  });

  return (
    <SafeAreaView
      style={{
        backgroundColor: semanticColors.surfaceBase,
        flex: 1,
      }}
    >
      <View
        style={{
          gap: 12,
          paddingHorizontal: 16,
          paddingTop: 16,
        }}
      >
        <Text
          style={[
            textStyles.headingLarge,
            {
              fontWeight: "800",
            },
          ]}
        >
          Find Your Movies / TV
        </Text>
        <SearchInput search={search} onChangeSearch={onChangeSearch} />
      </View>
      <FlatList
        data={
          movies.data && movies.data.results.length > 0
            ? movies.data.results
            : []
        }
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 12,
          paddingHorizontal: 16,
        }}
        contentContainerStyle={{
          paddingTop: 16,
        }}
        ListEmptyComponent={
          movies.isPending ? (
            <View style={{ padding: 20, alignItems: "center" }}>
              <ActivityIndicator size="large" />
            </View>
          ) : search.trim() ? (
            <View>
              <Text>Search for Movies or TV</Text>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <MovieCard
            id={item.id}
            original_title={item.original_name}
            overview={item.overview}
            backdrop_path={item.backdrop_path}
          />
        )}
      />
    </SafeAreaView>
  );
};

export default SearchScreen;
