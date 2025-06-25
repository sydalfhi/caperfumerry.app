import { View, Text, FlatList, ActivityIndicator } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRiwayat } from '../../../hooks/useRiwayat';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { RiwayatTransaksi } from '../../../types/riwayatType';

const TransactionsScreen = () => {
  const { data: dataRiwayat, isLoading: isLoadingRiwayat, isError: isErrorRiwayat, hasNextPage } = useRiwayat();
  console.log("🚀 ~ TransactionsScreen ~ hasNextPage:", hasNextPage)





  const renderItem = ({ item }: { item: RiwayatTransaksi }) => (
    <View className="p-4 mx-4 mb-3 bg-white shadow-sm rounded-xl">
      <View className="flex-row items-start justify-between mb-2">
        <View>
          <Text className="text-lg font-semibold text-gray-800">{item.outgoing_no}</Text>
          <Text className="text-gray-500">{item.outgoing_type}</Text>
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
          data={dataRiwayat?.pages[0]?.data || []}
          keyExtractor={(item) => item.outgoing_no}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <View className="items-center justify-center p-8">
              <Ionicons name="receipt-outline" size={48} color="#9ca3af" />
              <Text className="mt-2 text-gray-500">Tidak ada transaksi</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default TransactionsScreen;