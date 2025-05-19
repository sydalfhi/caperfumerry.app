import React from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';

export default function LoginScreen() {
  return (
    <SafeAreaView className="justify-center flex-1 px-6 bg-white">
      <View className="mb-10">
        <Text className="text-3xl font-bold text-primary">Welcome Back</Text>
        <Text className="mt-1 text-darkGray">Login to your account</Text>
      </View>

      <View className="space-y-4">
        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          className="p-3 text-black border rounded-lg border-gray"
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          className="p-3 text-black border rounded-lg border-gray"
        />
      </View>

      <TouchableOpacity className="mt-4">
        <Text className="text-sm text-right text-secondary">Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity className="p-4 mt-6 rounded-lg bg-primary">
        <Text className="text-lg font-semibold text-center text-white">Login</Text>
      </TouchableOpacity>

      <View className="flex-row justify-center mt-6">
        <Text className="text-darkGray">Don’t have an account? </Text>
        <TouchableOpacity>
          <Text className="font-semibold text-primary">Sign Up</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
