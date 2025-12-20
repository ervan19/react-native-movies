import OnboardingItem from "@/components/OnboardingItem";
import { useColorTheme } from "@/context/ColorThemeContext";
import { layoutStyles } from "@/styles/layout";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
    Animated,
    FlatList,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { semanticColors } = useColorTheme();
  const scrollX = useRef(new Animated.Value(0)).current;

  const slidesRef = useRef<FlatList<any> | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const viewableItemsChanges = useRef(
    ({ viewableItems }: { viewableItems: any }) => {
      setCurrentIndex(viewableItems[0].index);
    },
  ).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const handleNext = () => {
    if (currentIndex < onboardingList.length - 1) {
      slidesRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      router.push("/(tabs)");
    }
  };

  const onboardingList = [
    {
      id: "1",
      title: "Welcome to MoviTime",
      description:
        "Discover movies and TV shows tailored just for you. All your entertainment starts here.",
      imageUrl: require("../assets/images/onboarding-1.jpg"),
    },
    {
      id: "2",
      title: "Explore Trending Movies",
      description:
        "Stay updated with the latest blockbusters and trending titles. Never miss what everyone’s watching.",
      imageUrl: require("../assets/images/onboarding-2.jpg"),
    },
    {
      id: "3",
      title: "Save Your Favorites",
      description:
        "Bookmark movies and shows you love. Build your personal watchlist anytime.",
      imageUrl: require("../assets/images/onboarding-3.jpg"),
    },
    {
      id: "4",
      title: "Watch Anytime, Anywhere",
      description:
        "Enjoy your favorite movies wherever you are. Entertainment that fits your lifestyle.",
      imageUrl: require("../assets/images/onboarding-4.jpg"),
    },
  ];

  return (
    <SafeAreaView>
      <View
        style={[
          layoutStyles.centerColumn,
          {
            width,
            height: "100%",
            justifyContent: "center",
            gap: 24,
          },
        ]}
      >
        <Animated.FlatList
          ref={slidesRef}
          data={onboardingList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OnboardingItem
              title={item.title}
              description={item.description}
              imageSrc={item.imageUrl}
            />
          )}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false },
          )}
          scrollEventThrottle={16}
          onViewableItemsChanged={viewableItemsChanges}
          viewabilityConfig={viewConfig}
        />

        <TouchableOpacity
          style={[
            layoutStyles.center,
            {
              padding: 4,
              borderRadius: 100,
              backgroundColor: semanticColors.iconBrand,
            },
          ]}
          onPress={handleNext}
        >
          <ChevronRight size={40} color={"white"} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
