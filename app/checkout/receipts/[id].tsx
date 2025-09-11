import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAuthStore } from '../../../store/authStore';
import * as Print from 'expo-print';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { useTransactionDetail } from '../../../hooks/useRiwayat';
const ReceiptsScreen = () => {
  // Assuming you're passing the data through route.params
  const { id } = useLocalSearchParams();
  const { user } = useAuthStore()
  const ware_code = user?.ware_code;
  const outgoing_no = id;
  const router = useRouter();


  const { data: receiptData, isLoading, isError } = useTransactionDetail(user?.ware_code || '', id);


  useEffect(() => {
    console.info(receiptData);
  }, [receiptData]);
  // Calculate totals
  const subtotal = receiptData.data.reduce((sum, item) => sum + item.price_sell, 0);
  const discountTotal = receiptData.data.reduce((sum, item) => sum + (item.discount || 0), 0);
  const total = subtotal - discountTotal;


  return (

    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView className="flex-1 px-4 pt-6">
        {/* Header with success icon */}
        <View className="items-center mb-6">
          <View className="p-4 mb-3 bg-green-100 rounded-full">
            <Feather name="check-circle" size={80} color="#10B981" />
          </View>
          <Text className="text-2xl font-bold text-gray-800">Payment Successful</Text>
          <Text className="mt-2 text-gray-500">Thank you for your purchase!</Text>
        </View>

        {/* Receipt Card */}
        <View className="mb-6 overflow-hidden bg-white shadow-sm rounded-xl shadow-gray-300">
          {/* Receipt Header */}
          <View className="px-6 py-4 bg-blue-600">
            <Text className="text-lg font-bold text-white">Transaction Receipt</Text>
          </View>

          {/* Transaction Info */}
          <View className="p-6">
            <View className="flex-row items-center mb-4">
              <View className="p-2 mr-3 bg-blue-100 rounded-full">
                <MaterialIcons name="receipt" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Transaction No</Text>
                <Text className="text-lg font-bold text-gray-800">{outgoing_no}</Text>
              </View>
            </View>

            <View className="flex-row items-center mb-4">
              <View className="p-2 mr-3 bg-blue-100 rounded-full">
                <MaterialIcons name="store" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Warehouse</Text>
                <Text className="text-lg font-bold text-gray-800">{ware_code}</Text>
              </View>
            </View>

            <View className="flex-row items-center">
              <View className="p-2 mr-3 bg-blue-100 rounded-full">
                <Feather name="calendar" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Date</Text>
                <Text className="text-lg font-bold text-gray-800">
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="h-px mx-6 bg-gray-200" />

          {/* Items List */}
          <View className="p-6">
            <Text className="mb-4 text-lg font-bold text-gray-800">Purchased Items</Text>
            {receiptData.data.map((item, index) => (
              <View
                key={item.mtrl_code}
                className={`pb-4 ${index !== receiptData.data.length - 1 ? 'border-b border-gray-100 mb-4' : ''}`}
              >
                <View className="flex-row justify-between mb-1">
                  <Text className="font-medium text-gray-800">{item.mtrl_name}</Text>
                  <Text className="font-medium">Rp {item.price_sell.toLocaleString()}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">
                    {item.outgoing_qty} {item.unit_code} × Rp {item.unit_price.toLocaleString()}
                  </Text>
                  {item.discount > 0 && (
                    <Text className="text-sm text-red-500">-Rp {item.discount.toLocaleString()}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View className="h-px mx-6 bg-gray-200" />

          {/* Summary */}
          <View className="p-6">
            <Text className="mb-4 text-lg font-bold text-gray-800">Payment Summary</Text>
            <View className="flex-row justify-between mb-3">
              <Text className="text-gray-500">Subtotal:</Text>
              <Text>Rp {subtotal.toLocaleString()}</Text>
            </View>
            {discountTotal > 0 && (
              <View className="flex-row justify-between mb-3">
                <Text className="text-gray-500">Discount:</Text>
                <Text className="text-red-500">-Rp {discountTotal.toLocaleString()}</Text>
              </View>
            )}
            <View className="my-3 border-t border-gray-200" />
            <View className="flex-row justify-between">
              <Text className="text-lg font-bold text-gray-800">Total:</Text>
              <Text className="text-xl font-bold text-blue-600">Rp {total.toLocaleString()}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-lg font-bold text-gray-800">Total Poin Transaksi:</Text>
              <Text className="text-xl font-bold text-blue-600">
                {Math.floor((total || 0) / 1000)} poin
              </Text>
            </View>

          </View>
        </View>

        {/* Footer Note */}
        <View className="items-center px-4 py-6 mb-6 bg-white shadow-sm rounded-xl shadow-gray-300">
          <FontAwesome name="info-circle" size={20} color="#6B7280" className="mb-2" />
          <Text className="text-center text-gray-500">
            This receipt serves as your proof of purchase. Please keep it for your records.
          </Text>
          <Text className="mt-4 text-xs text-gray-400">
            Transaction ID: {outgoing_no}
          </Text>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View className="flex-row p-4 space-x-3 bg-white border-t border-gray-200">
        <TouchableOpacity
          className="flex-row items-center justify-center flex-1 px-4 py-3 bg-gray-100 rounded-lg"
          onPress={() => router.replace('/tabs/home')}
        >
          <Feather name="home" size={18} color="#4B5563" className="mr-2" />
          <Text className="font-medium text-gray-700">Back to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-row items-center justify-center flex-1 px-4 py-3 bg-blue-600 rounded-lg"
          onPress={() => {
            printReceiptHTML({
              id: outgoing_no,
              ware_code,
              receiptData: receiptData.data,
              subtotal,
              discountTotal,
              total,
            });
          }}

        >
          <Feather name="printer" size={18} color="white" className="mr-2" />
          <Text className="font-medium text-white">Print Receipt</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView >

  )
}


const printReceiptHTML = async ({
  receiptData,
  subtotal,
  discountTotal,
  total,
  ware_code,
  id,
}) => {
  const formatDate = () => {
    const options = {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  const formatRupiah = (num) =>
    'Rp ' + Number(num).toLocaleString('id-ID');

  const html = `
    <html>
      <body style="font-family: 'Times New Roman', Times, serif; font-size:12px;">
        <div style="text-align: center;">
          <h3 style="margin:0;">MY SHOP</h3>
          <p style="margin:2px 0;">Jl. Contoh No. 123, Kota Anda</p>
          <p style="margin:2px 0;">Telp: (021) 123-4567</p>
        </div>
        <hr/>

        <p>No. Transaksi: <strong>${id}</strong></p>
        <p>Tanggal: <strong>${formatDate()}</strong></p>
        <p>Kasir: <strong>${ware_code}</strong></p>

        <hr/>

        ${receiptData
      .map(
        (item) => `
            <div style="margin-bottom: 6px;">
              <p style="margin:0;"><strong>${item.mtrl_name}</strong></p>
              <p style="margin:0; font-size:11px;">
                ${item.outgoing_qty} ${item.unit_code} x ${formatRupiah(item.price_sell)}
              </p>
            </div>
          `
      )
      .join('')}

        <hr/>

        <p style="margin:4px 0;">Subtotal: <strong>${formatRupiah(subtotal)}</strong></p>

        ${discountTotal > 0
      ? `<p style="margin:4px 0;">Diskon: <strong style="color:red">- ${formatRupiah(discountTotal)}</strong></p>`
      : ''
    }

        <p style="margin:6px 0; font-size:14px;"><strong>Total: ${formatRupiah(total)}</strong></p>

        <hr/>

        <p style="text-align: center; font-size:12px; margin-top: 20px;"><strong>TERIMA KASIH</strong></p>
        <p style="text-align: center; font-size:10px;">Barang yang sudah dibeli tidak dapat ditukar/dikembalikan</p>
      </body>
    </html>
  `;

  await Print.printAsync({ html });
};




export default ReceiptsScreen;