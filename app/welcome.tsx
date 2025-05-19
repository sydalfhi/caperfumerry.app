// app/welcome.tsx
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function WelcomeScreen() {
  const router = useRouter();

  const handleContinue = () => {
    router.push('/tabs/home');
  };

  return (
    <View className="items-center justify-center flex-1 px-6 bg-white">
      <Text className="mb-6 text-3xl font-bold text-blue-600">Welcome 👋</Text>
      <Text className="mb-8 text-lg text-center text-gray-700">
        Selamat datang di aplikasi kami! Klik lanjut untuk masuk.
      </Text>
      <Pressable
        className="px-6 py-3 bg-blue-600 rounded-full"
        onPress={handleContinue}
      >
        <Text className="text-lg font-semibold text-white">Lanjut</Text>
      </Pressable>
    </View>
  );
}
