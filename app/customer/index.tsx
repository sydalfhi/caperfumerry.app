import React from 'react'
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native'
import { useCustomers } from '../../hooks/useCustomers';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Customer } from '../../types/customer';
import Ionicons from '@expo/vector-icons/Ionicons';
import { getAvatarColor } from '../../utils/avatar';
import { getInitials } from '../../utils/users';


const CustomerScreen = () => {
    const router = useRouter();
    const {
        data,
        isLoading: customerLoading,
        isError: customerError,
    } = useCustomers();

    if (customerLoading) {
        return (
            <SafeAreaView className="items-center justify-center flex-1 bg-gray-100">
                <ActivityIndicator size="large" />
            </SafeAreaView>
        );
    }

    if (customerError) {
        return (
            <SafeAreaView className="items-center justify-center flex-1 bg-gray-100">
                <Text className="text-red-500">Error loading customers</Text>
            </SafeAreaView>
        );
    }





    const handleCustomerPress = (customerId: number) => {
        router.push(`/customer/detail/${customerId}`);
    };

    const renderItem = ({ item }: { item: Customer }) => (
        <TouchableOpacity
            onPress={() => handleCustomerPress(item.cust_id)}
            className="mx-4 my-1 bg-white rounded-lg shadow-sm"
            activeOpacity={0.7}
        >
            <View className="flex-row items-center p-4">
                <View
                    className={`w-12 h-12 rounded-md items-center justify-center mr-4 ${item.sex === 'L' ? 'bg-blue-500' : 'bg-pink-500'
                        }`}
                >
                    <Text className="text-lg font-bold text-white">{getInitials(item.cust_name)}</Text>
                </View>

                <View className="flex-1">
                    <Text className="text-lg font-semibold text-gray-800">{item.cust_name}</Text>
                    <Text className="text-gray-500">{item.phone}</Text>
                    <Text className="mt-1 text-sm text-gray-400" numberOfLines={1}>{item.email}</Text>
                </View>
                <View className="px-2 py-1 bg-gray-100 rounded-full">
                    <Text className="text-xs text-gray-600">{item.sex === 'L' ? 'Male' : 'Female'}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (

        <SafeAreaView className="flex-1 -mt-14 bg-gray">
            {/* Floating  Button */}
            <TouchableOpacity
                onPress={() => router.push('/customer/form')}
                className="absolute z-50 items-center justify-center bg-blue-500 rounded-full shadow-lg bottom-10 right-6 w-14 h-14"
            >
                <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
            <View className="px-6 py-4 my-5 bg-white border-b border-gray-200">
                <Text className="text-2xl font-bold text-gray-800">Customers</Text>
                <Text className="text-gray-500">{data?.response?.length || 0} customers found</Text>
            </View>

            <FlatList
                data={data?.response || []}
                keyExtractor={(item) => item?.cust_id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{
                    paddingVertical: 8,
                    paddingBottom: 70 // Add 100px bottom padding
                }}
                ListEmptyComponent={
                    <View className="items-center justify-center flex-1 p-8">
                        <Text className="text-gray-500">No customers found</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

export default CustomerScreen;