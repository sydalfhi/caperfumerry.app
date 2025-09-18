// app/transaction/[id].tsx
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import React from 'react';
import { Link, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTransactionDetail } from '../../../../hooks/useRiwayat';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../../../store/authStore';

const TransactionIdScreen = () => {
  const { id } = useLocalSearchParams();
  const { user } = useAuthStore();

  const { data: transaction, isLoading, isError } = useTransactionDetail(user?.ware_code || '', id);

  if (isLoading) {
    return (
      <SafeAreaView className="items-center justify-center flex-1">
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView className="items-center justify-center flex-1">
        <Text className="text-red-500">Gagal memuat detail transaksi</Text>
      </SafeAreaView>
    );
  }

  const header = transaction?.data?.header?.[0];
  const total = transaction?.data?.detail?.reduce((sum: number, item: any) => {
    return sum + (item.price_sell * item.outgoing_qty);
  }, 0);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="p-4">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-gray-900">Detail Transaksi</Text>
          <View className='flex-row gap-5'>
            <Link href={`/checkout/receipts/${id}`}><Ionicons name="print" size={24} color="#007AFF" /></Link>
            <Text className="px-3 py-1 text-xs font-medium bg-gray-200 rounded-full">#{id}</Text>
          </View>
        </View>

        {/* Transaction Summary */}
        <View className="p-5 mb-6 bg-white shadow-sm rounded-xl">
          {/* Nomor Transaksi */}
          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="receipt-outline" size={20} color="#4b5563" />
              <Text className="ml-2 text-gray-600">Nomor Transaksi</Text>
            </View>
            <Text className="font-medium text-gray-900">{id}</Text>
          </View>

          {/* Tanggal */}
          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="calendar-outline" size={20} color="#4b5563" />
              <Text className="ml-2 text-gray-600">Tanggal</Text>
            </View>
            <Text className="font-medium text-gray-900">{header?.outgoing_date}</Text>
          </View>

          {/* Kasir */}
          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={20} color="#4b5563" />
              <Text className="ml-2 text-gray-600">Kasir</Text>
            </View>
            <Text className="font-medium text-gray-900">{header?.cashier}</Text>
          </View>

          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={20} color="#4b5563" />
              <Text className="ml-2 text-gray-600">Customer</Text>
            </View>
            <Text className="font-medium text-gray-900">{header?.customer}</Text>
          </View>

          {/* Total */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="card-outline" size={20} color="#4b5563" />
              <Text className="ml-2 text-gray-600">Total</Text>
            </View>
            <Text className="text-lg font-bold text-green-600">
              Rp{total?.toLocaleString('id-ID')}
            </Text>
          </View>
        </View>

        {/* Items List */}
        <Text className="mb-3 text-lg font-semibold text-gray-900">Daftar Item</Text>
        <View className="mb-6 bg-white shadow-sm rounded-xl">
          {transaction?.data?.detail?.map((item: any, index: number) => (
            <View
              key={index}
              className={`p-4 ${index !== transaction.data.detail.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <View className="flex-row justify-between mb-2">
                <Text className="font-medium text-gray-900">{item.mtrl_name}</Text>
                <Text className="font-medium text-gray-900">
                  Rp{(item.price_sell * item.outgoing_qty).toLocaleString('id-ID')}
                </Text>
              </View>

              <View className="flex-row justify-between">
                <View className="flex-row">
                  <Text className="text-gray-500">{item.outgoing_qty} x </Text>
                  <Text className="text-gray-500">Rp{item.price_sell.toLocaleString('id-ID')}</Text>
                </View>
                <Text className="text-sm text-gray-500">{item.unit_code}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Free Items */}
        {transaction?.data?.free?.length > 0 && (
          <>
            <Text className="mb-3 text-lg font-semibold text-gray-900">Bonus / Gratis</Text>
            <View className="mb-6 bg-white shadow-sm rounded-xl">
              {transaction.data.free.map((item: any, index: number) => (
                <View
                  key={index}
                  className={`p-4 ${index !== transaction.data.free.length - 1 ? 'border-b border-gray-100' : ''}`}
                >
                  <View className="flex-row justify-between mb-2">
                    <Text className="font-medium text-gray-900">{item.mtrl_name}</Text>
                    <Text className="font-medium text-green-600">Gratis</Text>
                  </View>
                  <Text className="text-sm text-gray-500">
                    {item.outgoing_qty} {item.unit_code}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Payment Info */}
        <Text className="mb-3 text-lg font-semibold text-gray-900">Pembayaran</Text>
        <View className="p-5 mb-6 bg-white shadow-sm rounded-xl">
          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <Text className="text-gray-600">Metode Pembayaran</Text>
            <Text className="font-medium text-gray-900">{header?.outgoing_type}</Text>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-gray-600">Status</Text>
            <View className="px-3 py-1 bg-green-100 rounded-full">
              <Text className="text-sm font-medium text-green-800">Berhasil</Text>
            </View>
          </View>
        </View>

        {/* Optional: Customer Info */}
        <View className="p-5 mb-6 bg-white shadow-sm rounded-xl">
          <Text className="mb-3 text-lg font-semibold text-gray-900">Pelanggan</Text>
          <View className="flex-row items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <Text className="text-gray-600">Nama</Text>
            <Text className="font-medium text-gray-900">{header?.customer}</Text>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-gray-600">Point Sekarang</Text>
            <Text className="font-medium text-gray-900">{header?.point_customer}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView >
  );
};

export default TransactionIdScreen;
