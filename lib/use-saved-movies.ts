import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const SAVED_MOVIES_KEY = "@saved_movies";

export const useSavedMovies = () => {
  const [savedMovies, setSavedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSavedMovies();
  }, []);

  const loadSavedMovies = async () => {
    try {
      const jsonValue = await AsyncStorage.getItem(SAVED_MOVIES_KEY);
      const movies = jsonValue != null ? JSON.parse(jsonValue) : [];
      setSavedMovies(movies);
    } catch (error) {
      console.error("Error loading saved movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveMovie = async (movie: Movie) => {
    try {
      if (savedMovies.some((m) => m.id === movie.id)) {
        return false;
      }
      const updatedMovies = [...savedMovies, movie];
      const jsonValue = JSON.stringify(updatedMovies);
      await AsyncStorage.setItem(SAVED_MOVIES_KEY, jsonValue);
      setSavedMovies(updatedMovies);
      return true;
    } catch (error) {
      console.error("Error saving movie:", error);
      return false;
    }
  };

  const removeMovie = async (movieId: number) => {
    try {
      const updatedMovies = savedMovies.filter((movie) => movie.id !== movieId);
      const jsonValue = JSON.stringify(updatedMovies);
      await AsyncStorage.setItem(SAVED_MOVIES_KEY, jsonValue);
      setSavedMovies(updatedMovies);
      return true;
    } catch (error) {
      console.error("Error removing movie:", error);
      return false;
    }
  };

  const isMovieSaved = useCallback(
    (movieId: number) => {
      return savedMovies.some((movie) => movie.id === movieId);
    },
    [savedMovies]
  );

  return {
    savedMovies,
    loading,
    saveMovie,
    removeMovie,
    isMovieSaved,
    refreshSavedMovies: loadSavedMovies,
  };
};

