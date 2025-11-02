import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

import { icons } from "@/constants/icons";
import { images } from "@/constants/images";

const Profile = () => {
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 60,
          paddingBottom: 20,
        }}
      >
        <View className="items-center mb-8">
          <View className="w-24 h-24 rounded-full bg-white/20 items-center justify-center mb-4">
            <Image source={icons.person} className="w-16 h-16" />
          </View>
          <Text className="text-2xl text-white font-bold">John Doe</Text>
        </View>

        <View className="bg-white/10 rounded-lg p-4 mb-4">
          <Text className="text-gray-300 text-sm mb-1">Email</Text>
          <Text className="text-white text-base">john.doe@example.com</Text>
        </View>

        <View className="bg-white/10 rounded-lg p-4 mb-4">
          <Text className="text-gray-300 text-sm mb-1">Member Since</Text>
          <Text className="text-white text-base">January 2024</Text>
        </View>

        <View className="bg-white/10 rounded-lg p-4 mb-4">
          <Text className="text-gray-300 text-sm mb-1">Movies Watched</Text>
          <Text className="text-white text-2xl font-bold">127</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default Profile;
