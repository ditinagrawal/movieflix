import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

interface MovieCardProps extends Movie {
  onRemove?: () => void;
  showRemoveButton?: boolean;
}

export const MovieCard = ({
  id,
  title,
  poster_path,
  vote_average,
  release_date,
  onRemove,
  showRemoveButton = false,
}: MovieCardProps) => {
  const handleRemove = () => {
    if (onRemove) {
      onRemove();
    }
  };

  const CardContent = (
    <>
      <Image
        source={{
          uri: poster_path
            ? `https://image.tmdb.org/t/p/w500${poster_path}`
            : `https://placehold.co/600x400/1a1a1a/ffffff.png`,
        }}
        className="w-full h-52 rounded-lg"
      />
      <Text className="text-white text-sm font-bold mt-2" numberOfLines={1}>
        {title}
      </Text>
      <View className="flex-row items-center justify-start gap-x-1">
        <Image source={icons.star} className="size-4" />
        <Text className="text-white text-xs font-bold uppercase">
          {Math.round(vote_average / 2)}
        </Text>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-xs text-light-300 font-medium mt-1">
          {release_date.split("-")[0]}
        </Text>
      </View>
    </>
  );

  return (
    <View className="w-[30%]">
      <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity>{CardContent}</TouchableOpacity>
      </Link>
      {showRemoveButton && onRemove && (
        <TouchableOpacity
          onPress={handleRemove}
          className="mt-2 bg-red-500/80 rounded-lg py-2 flex-row items-center justify-center"
        >
          <Image source={icons.save} className="size-4 mr-1" tintColor="#fff" />
          <Text className="text-white text-xs font-semibold">Remove</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
