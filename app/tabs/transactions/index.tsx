import { View, Text, FlatList, ActivityIndicator, Touchable, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRiwayat } from '../../../hooks/useRiwayat';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { RiwayatTransaksi } from '../../../types/riwayatType';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../../store/authStore';

const TransactionsScreen = () => {

  const { user } = useAuthStore();
  // user?.ware_code || ''


  const router = useRouter();
  const { data: dataRiwayat, isLoading: isLoadingRiwayat, isError: isErrorRiwayat, fetchNextPage,
    hasNextPage,
    isFetchingNextPage, } = useRiwayat(user?.ware_code || '');

  const allItems = dataRiwayat?.pages.flatMap(page => page.items) || [];


  // Fungsi untuk handle tombol muat lebih banyak
  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };



  const renderFooter = () => {
    if (!hasNextPage) return null;

    return (
      <View className="items-center py-4 bg-transparent">
        {isFetchingNextPage ? (
          <ActivityIndicator size="small" color="#0000ff" />
        ) : (
          <TouchableOpacity
            onPress={handleLoadMore}
            className="px-6 py-3 rounded-lg bg-primary"
            style={{
              elevation: 3,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 3,
            }}
          >
            <Text className="font-medium text-white">Muat Lebih Banyak</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };



  const renderItem = ({ item }: { item: RiwayatTransaksi }) => (
    <Pressable onPress={() => {
      router.push(`/tabs/transactions/detail/${item.outgoing_no}`);
    }}>
      <View className="p-4 mx-4 mb-3 bg-white shadow-sm rounded-xl">
        <View className="flex-row items-start justify-between mb-2">
          <View>
            <Text className="text-lg font-semibold text-gray-800">{item.outgoing_type}</Text>
            <Text className="text-gray-500">{item.outgoing_no}</Text>
          </View>
          <Text className={`text-lg font-bold ${item.trans_amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(item.trans_amount)}
          </Text>
        </View>

        <View className="pt-3 mt-2 border-t border-gray-100">
          <View className="flex-row items-center mb-1">
            <Ionicons name="calendar-outline" size={16} color="#6b7280" />
            <Text className="ml-2 text-gray-600">{formatDate(item.outgoing_date)}</Text>
          </View>

          <View className="flex-row items-center mb-1">
            <Ionicons name="person-outline" size={16} color="#6b7280" />
            <Text className="ml-2 text-gray-600">Kasir: {item.cashier}</Text>
          </View>

          <View className="flex-row items-center">
            <Ionicons name="card-outline" size={16} color="#6b7280" />
            <Text className="ml-2 text-gray-600">Pembayaran: {item.payment_type}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );

  if (isLoadingRiwayat) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <ActivityIndicator size="large" color="#3b82f6" />
      </SafeAreaView>
    );
  }

  if (isErrorRiwayat) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <Text className="text-red-500">Gagal memuat riwayat transaksi</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-5">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Riwayat Transaksi</Text>
          <Text className="text-gray-500">Daftar transaksi terakhir Anda</Text>
        </View>

        {/* Transaction List */}
        <FlatList
          data={allItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.outgoing_no}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 30
          }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default TransactionsScreen;