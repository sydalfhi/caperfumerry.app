import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useLogin } from '../../../hooks/useLogin';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useAuthStore } from '../../../store/authStore';

// Validation schema
const LoginSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, 'Username too short!')
    .max(50, 'Username too long!')
    .required('Username is required'),
  password: Yup.string()
    .min(4, 'Password too short!')
    .required('Password is required'),
});

export default function LoginScreen() {
  const { mutate: login, isPending } = useLogin();
  const router = useRouter();

  const handleSubmit = (values, { setSubmitting }) => {

    login(values, {
      onSuccess: (data) => {
        setSubmitting(false);
        // Di handler login success
        if (data.success && data.data) {
          const userData = {
            id: data.data?.id,
            username: data.data?.username,
            ware_code: data.data?.ware_code,
            ware_name: data.data?.ware_name
          };

          useAuthStore.getState().setToken(data.data.token); // Jika ada token
          useAuthStore.getState().setUser(userData);

          router.replace('/tabs/home');
        }
      },
      onError: (error) => {
        setSubmitting(false);
        Alert.alert('Login Failed', error.message || 'An error occurred during login');
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-blue-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <Formik
          initialValues={{ username: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
            <View className="justify-center flex-1 px-8">
              {/* Header Section */}
              <View className="items-center mb-10">
                <View className="items-center justify-center w-20 h-20 mb-4 bg-blue-600 rounded-full">
                  <Text className="text-3xl font-bold text-white">S</Text>
                </View>
                <Text className="mt-4 text-3xl font-bold text-gray-900">Welcome Back</Text>
                <Text className="mt-2 text-gray-500">Sign in to continue your journey</Text>
              </View>

              {/* Form Section */}
              <View className="p-6 bg-white shadow-sm rounded-xl">
                <View className="mb-5">
                  <Text className="mb-2 text-sm font-medium text-gray-700">Username</Text>
                  <TextInput
                    placeholder="Enter your username"
                    placeholderTextColor="#9CA3AF"
                    onChangeText={handleChange('username')}
                    onBlur={handleBlur('username')}
                    value={values.username}
                    className="p-4 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:border-blue-500"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {touched.username && errors.username && (
                    <Text className="mt-1 text-sm text-red-600">{errors.username}</Text>
                  )}
                </View>

                <View className="mb-4">
                  <Text className="mb-2 text-sm font-medium text-gray-700">Password</Text>
                  <TextInput
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    onChangeText={handleChange('password')}
                    onBlur={handleBlur('password')}
                    value={values.password}
                    secureTextEntry
                    className="p-4 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:border-blue-500"
                  />
                  {touched.password && errors.password && (
                    <Text className="mt-1 text-sm text-red-600">{errors.password}</Text>
                  )}
                </View>

                <TouchableOpacity
                  className="items-end mb-6"
                  onPress={() => router.push('/forgot-password')}
                >
                  <Text className="text-sm font-medium text-blue-600">Forgot password?</Text>
                </TouchableOpacity>

                {/* Submit Button */}
                <TouchableOpacity
                  className={`flex-row items-center justify-center p-4 rounded-lg ${isSubmitting || isPending ? 'bg-blue-700' : 'bg-blue-600'}`}
                  onPress={handleSubmit}
                  // onPress={() => alert('Sign In')}
                  disabled={isSubmitting || isPending}
                  activeOpacity={0.8}
                >
                  {isSubmitting || isPending ? (
                    <>
                      <ActivityIndicator color="white" className="mr-2" />
                      <Text className="text-lg font-semibold text-white">Signing in...</Text>
                    </>
                  ) : (
                    <Text className="text-lg font-semibold text-white">Sign In</Text>
                  )}
                </TouchableOpacity>
              </View>

              {/* Divider */}
              <View className="flex-row items-center my-8">
                <View className="flex-1 h-px bg-gray-200" />
                <Text className="px-4 text-sm text-gray-500">OR</Text>
                <View className="flex-1 h-px bg-gray-200" />
              </View>

              {/* Footer */}
              <View className="flex-row justify-center mt-8">
                <Text className="text-gray-600">Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/register')}>
                  <Text className="font-semibold text-blue-600">Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </SafeAreaView >
  );
}