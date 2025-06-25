import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native'
import React from 'react'
import { useCustomerById } from '../../../hooks/useCustomers';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { getAvatarColor } from '../../../utils/avatar';
import { getInitials } from '../../../utils/users';

const CustomerDetailScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const {
        data,
        isLoading: customerLoading,
        isError: customerError,
    } = useCustomerById(id);

    if (customerLoading) {
        return (
            <SafeAreaView className="items-center justify-center flex-1 bg-gray-100">
                <ActivityIndicator size="large" />
            </SafeAreaView>
        );
    }

    if (customerError || !data?.response?.[0]) {
        return (
            <SafeAreaView className="items-center justify-center flex-1 bg-gray-100">
                <Text className="text-red-500">Error loading customer data</Text>
            </SafeAreaView>
        );
    }

    const customer = data.response[0];



    return (
        <SafeAreaView className="flex-1 -my-10 bg-gray-100">
            <TouchableOpacity
                onPress={() => router.push(`/customer/form/${customer.cust_id}`)}
                className="absolute z-50 items-center justify-center bg-blue-500 rounded-full shadow-lg bottom-20 right-6 w-14 h-14"
            >
                <FontAwesome6 name="pen" size={22} color="white" />
            </TouchableOpacity>
            <ScrollView>
                {/* Header Section */}
                <View className="px-6 pt-4 pb-6 bg-white shadow-sm">
                    <View className="items-center mb-4">
                        <View className={`w-20 h-20 rounded-full ${getAvatarColor(customer.cust_name)} items-center justify-center mb-3`}>
                            <Text className="text-2xl font-bold text-white">{getInitials(customer.cust_name)}</Text>
                        </View>
                        <Text className="text-2xl font-bold text-gray-800">{customer.cust_name}</Text>
                        <Text className="text-gray-500">{customer.sex === 'L' ? 'Male' : 'Female'}</Text>
                    </View>
                </View>

                {/* Details Section */}
                <View className="p-6 mx-4 mt-4 bg-white rounded-lg shadow-sm">
                    <Text className="mb-4 text-lg font-semibold text-gray-800">Personal Information</Text>

                    <View className="space-y-4">
                        <View className="pb-3 border-b border-gray-100">
                            <Text className="text-sm text-gray-500">Card Number</Text>
                            <Text className="mt-1 text-gray-800">{customer.card_no}</Text>
                        </View>

                        <View className="pb-3 border-b border-gray-100">
                            <Text className="text-sm text-gray-500">NIK</Text>
                            <Text className="mt-1 text-gray-800">{customer.cust_nik}</Text>
                        </View>

                        <View className="pb-3 border-b border-gray-100">
                            <Text className="text-sm text-gray-500">Phone Number</Text>
                            <Text className="mt-1 text-gray-800">{customer.phone}</Text>
                        </View>

                        <View className="pb-3 border-b border-gray-100">
                            <Text className="text-sm text-gray-500">Email</Text>
                            <Text className="mt-1 text-gray-800">{customer.email}</Text>
                        </View>
                    </View>
                </View>

                <View className="p-6 mx-4 mt-4 mb-6 bg-white rounded-lg shadow-sm">
                    <Text className="mb-4 text-lg font-semibold text-gray-800">Additional Information</Text>

                    <View className="flex-row items-center justify-between py-2">
                        <Text className="text-gray-500">Customer ID</Text>
                        <Text className="font-medium text-gray-800">{customer.cust_id}</Text>
                    </View>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default CustomerDetailScreen