import React, { useEffect, useState } from "react";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";

import { icons } from "@/constants/icons";
import { fetchMovieDetails } from "@/lib/api";
import { useFetch } from "@/lib/use-fetch";
import { useSavedMovies } from "@/lib/use-saved-movies";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text } from "react-native";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-sm mt-2">
      {value || "N/A"}
    </Text>
  </View>
);

const MovieDetails = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch(() => fetchMovieDetails(id as string));
  const { saveMovie, removeMovie, isMovieSaved } = useSavedMovies();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (movie) {
      setSaved(isMovieSaved(movie.id));
    }
  }, [movie, isMovieSaved]);

  const handleSaveToggle = async () => {
    if (!movie) return;

    const movieToSave: Movie = {
      id: movie.id,
      title: movie.title,
      adult: movie.adult,
      backdrop_path: movie.backdrop_path || "",
      genre_ids: movie.genres.map((g) => g.id),
      original_language: movie.original_language,
      original_title: movie.original_title,
      overview: movie.overview || "",
      popularity: movie.popularity,
      poster_path: movie.poster_path || "",
      release_date: movie.release_date,
      video: movie.video,
      vote_average: movie.vote_average,
      vote_count: movie.vote_count,
    };

    if (saved) {
      await removeMovie(movie.id);
      setSaved(false);
    } else {
      await saveMovie(movieToSave);
      setSaved(true);
    }
  };
  return (
    <View className="flex-1 bg-primary">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View>
          <Image
            source={{
              uri: `https://image.tmdb.org/t/p/w500${movie?.backdrop_path}`,
            }}
            className="w-full h-96 rounded-lg"
          />
        </View>
        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white text-xl font-bold">{movie?.title}</Text>
          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">
              {movie?.release_date?.split("-")[0]} •
            </Text>
            <Text className="text-light-200 text-sm">{movie?.runtime}m</Text>
          </View>
          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />

            <Text className="text-white font-bold text-sm">
              {Math.round(movie?.vote_average ?? 0)}/10
            </Text>

            <Text className="text-light-200 text-sm">
              ({movie?.vote_count} votes)
            </Text>
          </View>
          <MovieInfo label="Overview" value={movie?.overview} />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(" • ") || "N/A"}
          />

          <View className="flex flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={`$${(movie?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round(
                (movie?.revenue ?? 0) / 1_000_000
              )} million`}
            />
          </View>

          <MovieInfo
            label="Production Companies"
            value={
              movie?.production_companies?.map((c) => c.name).join(" • ") ||
              "N/A"
            }
          />
        </View>
      </ScrollView>
      <View className="absolute bottom-5 left-0 right-0 mx-5 gap-2 z-50">
        <TouchableOpacity
          className="bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center"
          onPress={handleSaveToggle}
        >
          <Image source={icons.save} className="size-5 mr-2" tintColor="#fff" />
          <Text className="text-white font-semibold text-base">
            {saved ? "Remove from Saved" : "Save to Watch Later"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="bg-white/20 rounded-lg py-3.5 flex flex-row items-center justify-center"
          onPress={router.back}
        >
          <Image
            source={icons.arrow}
            className="size-5 mr-1 mt-0.5 rotate-180"
            tintColor="#fff"
          />
          <Text className="text-white font-semibold text-base">Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MovieDetails;
