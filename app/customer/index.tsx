import React, { useState } from 'react'
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Customer } from '../../types/customer';
import Ionicons from '@expo/vector-icons/Ionicons';
import { getInitials } from '../../utils/users';
import { useInfiniteSearchCustomer } from '../../hooks/useInfiniteSearchCustomer';

const CustomerScreen = () => {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    // Hanya gunakan infinite query
    const {
        data: infiniteData,
        isLoading: infiniteLoading,
        isError: infiniteError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteSearchCustomer(searchQuery);

    const handleSearch = (text: string) => {
        setSearchQuery(text || ""); // Pastikan selalu string
    };

    const handleLoadMore = () => {
        if (hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    };

    const handleCustomerPress = (customerId: number) => {
        router.push(`/customer/detail/${customerId}`);
    };

    // Gabungkan semua data dari infinite query
    const allCustomers = infiniteData?.pages.flatMap(page => page.data) || [];

    // Gunakan data hanya jika search query >= 3 karakter
    const displayedData = searchQuery.length >= 3 ? allCustomers : [];

    const renderItem = ({ item }: { item: Customer }) => (
        <TouchableOpacity
            onPress={() => handleCustomerPress(item.cust_id)}
            className="mx-4 my-1 bg-white rounded-lg shadow-sm"
            activeOpacity={0.7}
        >
            <View className="flex-row items-center p-4">
                <View
                    className={`w-12 h-12 rounded-md items-center justify-center mr-4 ${item.sex === 'L' ? 'bg-blue-500' : 'bg-pink-500'}`}
                >
                    <Text className="text-lg font-bold text-white">
                        {getInitials(item?.cust_name)}
                    </Text>
                </View>

                <View className="flex-1">
                    <Text className="text-lg font-semibold text-gray-800">
                        {item?.nama_customer || 'No Name'}
                    </Text>
                    <Text className="text-gray-500">
                        {item?.phone || 'No Phone'}
                    </Text>
                    <Text className="mt-1 text-sm text-gray-400" numberOfLines={1}>
                        {item?.alamat || 'alamat'}
                    </Text>
                </View>
                <View className="px-2 py-1 bg-gray-100 rounded-full">
                    <Text className="text-xs text-gray-600">
                        {Math.floor(item?.total) || '0'}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderFooter = () => {
        if (!isFetchingNextPage) return null;
        return (
            <View className="items-center py-4">
                <ActivityIndicator size="small" />
            </View>
        );
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100">
            {/* Search Input */}
            <View className="p-4 bg-white">
                <View className="flex-row items-center px-4 bg-gray-100 rounded-lg">
                    <Ionicons name="search" size={20} color="gray" />
                    <TextInput
                        className="flex-1 px-4 py-3"
                        placeholder="Cari customer (min. 3 karakter)..."
                        value={searchQuery}
                        onChangeText={handleSearch}
                        clearButtonMode="while-editing"
                    />
                </View>
            </View>

            {/* Loading State */}
            {infiniteLoading && (
                <View className="items-center justify-center py-8">
                    <ActivityIndicator size="large" />
                    <Text className="mt-2 text-gray-500">Mencari...</Text>
                </View>
            )}

            {/* Error State */}
            {infiniteError && (
                <View className="items-center justify-center p-8">
                    <Text className="text-red-500">Error loading customers</Text>
                </View>
            )}

            {/* Results */}
            <FlatList
                data={displayedData}
                keyExtractor={(item) => item?.cust_id.toString()}
                renderItem={renderItem}
                contentContainerStyle={{
                    paddingVertical: 8,
                    paddingBottom: 100
                }}
                ListEmptyComponent={
                    searchQuery.length >= 3 ? (
                        <View className="items-center justify-center p-8">
                            <Text className="text-gray-500">
                                {infiniteLoading ? 'Mencari...' : 'Tidak ada customer yang ditemukan'}
                            </Text>
                        </View>
                    ) : (
                        <View className="items-center justify-center p-8">
                            <Ionicons name="search" size={48} color="#d1d5db" />
                            <Text className="mt-4 text-center text-gray-500">
                                Ketik minimal 3 karakter{'\n'}untuk mencari customer
                            </Text>
                        </View>
                    )
                }
                // Untuk infinite scroll
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
            />

            {/* Floating Button */}
            <TouchableOpacity
                onPress={() => router.push('/customer/form')}
                className="absolute z-50 items-center justify-center bg-blue-500 rounded-full shadow-lg bottom-10 right-6 w-14 h-14"
            >
                <Ionicons name="add" size={24} color="white" />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default CustomerScreen;