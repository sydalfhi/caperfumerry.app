import { View, Text, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from '../../../store/authStore';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { localVersionApp } from '../../../constants/versi';

const SettingScreen = () => {
    const { user, clearAuth } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Logout",
                    onPress: () => {
                        clearAuth();
                        router.replace('/welcome');
                    },
                    style: "destructive"
                }
            ]
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <StatusBar style="dark" />

            {/* Header */}
            <View className="px-6 py-4 border-b border-gray-200">
                <Text className="text-2xl font-bold text-gray-800">Settings</Text>
            </View>

            {/* User Info Section */}
            <View className="p-6 mx-4 my-6 bg-white shadow-sm rounded-xl">
                <View className="flex-row items-center mb-4">
                    <View className="items-center justify-center w-12 h-12 mr-4 rounded-full bg-primary-100">
                        <Ionicons name="person" size={24} color="#3B82F6" />
                    </View>
                    <View>
                        <Text className="text-lg font-semibold text-gray-800">{user?.username || 'Guest'}</Text>
                        <Text className="text-gray-500">Nama Toko: {user?.ware_name || '-'}</Text>
                        <Text className="text-gray-500">Warehouse: {user?.ware_code || '-'}</Text>
                    </View>
                </View>
                {/* 
                <View className="flex-row justify-between py-3 border-t border-gray-100">
                    <Text className="text-gray-600">User ID</Text>
                    <Text className="font-medium text-gray-800">{user?.id || '-'}</Text>
                </View> */}
            </View>

            {/* App Info Section */}
            <View className="p-6 mx-4 my-2 bg-white shadow-sm rounded-xl">
                <View className="flex-row justify-between py-3">
                    <Text className="text-gray-600">App Version</Text>
                    <Text className="font-medium text-gray-800">{localVersionApp}</Text>
                </View>
                <View className="flex-row justify-between py-3 border-t border-gray-100">
                    <Text className="text-gray-600">Build Number</Text>
                    <Text className="font-medium text-gray-800">1.0.0.1</Text>
                </View>
            </View>

            {/* Logout Button */}
            <TouchableOpacity
                className="flex-row items-center justify-center p-4 mx-4 mt-8 bg-red-50 rounded-xl"
                onPress={handleLogout}
            >
                <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                <Text className="ml-2 font-medium text-red-600">Logout</Text>
            </TouchableOpacity>

            {/* Footer */}
            {/* <View className="justify-end flex-1 pb-6"> */}
            {/* <Text className="text-center text-gray-400">© 2023 Your Company Name</Text> */}
            {/* </View> */}
        </SafeAreaView>
    );
};

export default SettingScreen;