import { useFocusEffect } from "@react-navigation/native";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

import { MovieCard } from "@/components/movie-card";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { useSavedMovies } from "@/lib/use-saved-movies";

const Saved = () => {
  const { savedMovies, loading, removeMovie, refreshSavedMovies } =
    useSavedMovies();

  useFocusEffect(
    React.useCallback(() => {
      refreshSavedMovies();
    }, [refreshSavedMovies])
  );

  const handleRemove = async (movieId: number) => {
    await removeMovie(movieId);
  };

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: "100%",
          paddingTop: 60,
          paddingBottom: 20,
        }}
      >
        <Image source={icons.logo} className="w-12 h-10 mb-5 mx-auto" />
        <Text className="text-2xl text-white font-bold mb-5 text-center">
          Saved Movies
        </Text>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            className="mt-10 self-center"
          />
        ) : savedMovies.length === 0 ? (
          <View className="items-center justify-center mt-20">
            <Text className="text-white text-lg mb-2">No saved movies yet</Text>
            <Text className="text-gray-400 text-sm">
              Save movies to watch later from movie details
            </Text>
          </View>
        ) : (
          <FlatList
            data={savedMovies}
            renderItem={({ item }) => (
              <MovieCard
                {...item}
                showRemoveButton={true}
                onRemove={() => handleRemove(item.id)}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{
              justifyContent: "flex-start",
              gap: 20,
              paddingRight: 5,
              marginBottom: 10,
            }}
            scrollEnabled={false}
          />
        )}
      </ScrollView>
    </View>
  );
};

export default Saved;
