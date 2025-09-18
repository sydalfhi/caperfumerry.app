import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAuthStore } from '../../../store/authStore';
import * as Print from 'expo-print';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import { useTransactionDetail } from '../../../hooks/useRiwayat';

const ReceiptsScreen = () => {
  const { id } = useLocalSearchParams();
  const { user } = useAuthStore()
  const ware_code = user?.ware_code;
  const outgoing_no = id;
  const router = useRouter();

  const { data: receiptData, isLoading, isError } = useTransactionDetail(user?.ware_code || '', id);


  // Handle loading and error states
  if (isLoading) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <Text>Loading receipt data...</Text>
      </SafeAreaView>
    );
  }

  if (isError || !receiptData) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <Text>Error loading receipt data.</Text>
        <TouchableOpacity onPress={() => router.back()} className="px-4 py-2 mt-4 bg-blue-600 rounded-lg">
          <Text className="text-white">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Extract data from the new structure
  const { detail = [], free = [], header = [] } = receiptData.data;
  const transactionHeader = header.length > 0 ? header[0] : {};

  // Calculate totals from detail items
  const subtotal = detail.reduce((sum, item) => sum + (item.price_sell || 0) * (item.outgoing_qty || 0), 0);
  const discountTotal = detail.reduce((sum, item) => sum + (item.discount || 0), 0);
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

            <View className="flex-row items-center mb-4">
              <View className="p-2 mr-3 bg-blue-100 rounded-full">
                <Feather name="user" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Customer</Text>
                <Text className="text-lg font-bold text-gray-800">{transactionHeader.customer || 'N/A'}</Text>
              </View>
            </View>

            <View className="flex-row items-center">
              <View className="p-2 mr-3 bg-blue-100 rounded-full">
                <Feather name="calendar" size={20} color="#3B82F6" />
              </View>
              <View>
                <Text className="text-sm text-gray-500">Date</Text>
                <Text className="text-lg font-bold text-gray-800">
                  {transactionHeader.outgoing_date ?
                    new Date(transactionHeader.outgoing_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    }) :
                    new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })
                  }
                </Text>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View className="h-px mx-6 bg-gray-200" />

          {/* Items List */}
          <View className="p-6">
            <Text className="mb-4 text-lg font-bold text-gray-800">Purchased Items</Text>
            {detail.map((item, index) => (
              <View
                key={`${item.mtrl_code}-${index}`}
                className={`pb-4 ${index !== detail.length - 1 ? 'border-b border-gray-100 mb-4' : ''}`}
              >
                <View className="flex-row justify-between mb-1">
                  <Text className="font-medium text-gray-800">{item.mtrl_name}</Text>
                  <Text className="font-medium">Rp {((item.price_sell || 0) * (item.outgoing_qty || 0)).toLocaleString()}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-500">
                    {item.outgoing_qty} {item.unit_code} × Rp {(item.price_sell || 0).toLocaleString()}
                  </Text>
                  {item.discount > 0 && (
                    <Text className="text-sm text-red-500">-Rp {item.discount.toLocaleString()}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>

          {/* Free Items */}
          {free.length > 0 && (
            <>
              <View className="h-px mx-6 bg-gray-200" />
              <View className="p-6">
                <Text className="mb-4 text-lg font-bold text-green-600">Item Gratis</Text>
                {free.map((item, index) => (
                  <View
                    key={`free-${item.mtrl_code}-${index}`}
                    className={`pb-4 ${index !== free.length - 1 ? 'border-b border-gray-100 mb-4' : ''}`}
                  >
                    <View className="flex-row justify-between mb-1">
                      <Text className="font-medium text-gray-800">{item.mtrl_name}</Text>
                      <Text className="font-medium text-green-600">Gratis</Text>
                    </View>
                    <View className="flex-row justify-between">
                      <Text className="text-sm text-gray-500">
                        {item.outgoing_qty} {item.unit_code}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* Divider */}
          <View className="h-px mx-6 bg-gray-200" />

          {/* Summary */}
          <View className="p-6">
            <Text className="mb-4 text-lg font-bold text-gray-800">Payment Summary</Text>
            <View className="flex-row justify-between mb-3">
              <Text className="text-gray-500">Subtotal:</Text>
              <Text>Rp {subtotal.toLocaleString()}</Text>
            </View>
            <View className="flex-row justify-between mb-3">
              <Text className="text-gray-500">Jenis Transaksi:</Text>
              <Text>{transactionHeader.outgoing_type}</Text>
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
            {['Transaksi Poin', 'Transaksi Referral', 'Transaksi Point', 'Transaksi Referal'].includes(transactionHeader.outgoing_type) && (
              <>
                <View className="flex-row justify-between">
                  <Text className="text-gray-800 ">Total Poin:</Text>
                  <Text className="text-blue-600">{Math.floor((total || 0) / 1000)} poin</Text>
                </View>

                <View className="flex-row justify-between mt-3">
                  <Text className="text-gray-800 ">Sisa Poin Customer:</Text>
                  <Text className="text-blue-600">
                    {transactionHeader.point_customer} poin
                  </Text>
                </View>
              </>
            )}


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
              detail,
              free,
              header: transactionHeader,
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
    </SafeAreaView>
  )
}

const printReceiptHTML = async ({
  detail,
  free,
  header,
  subtotal,
  discountTotal,
  total,
  ware_code,
  id,
}) => {
  const formatDate = () => {
    if (header.outgoing_date) {
      const date = new Date(header.outgoing_date);
      // Format: DD/MM/YYYYHH:MM (tanpa spasi antara tanggal dan waktu)
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');

      return `${day}/${month}/${year}${hours}:${minutes}`;
    }

    // Default format jika tidak ada tanggal
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year}${hours}:${minutes}`;
  };

  const formatRupiah = (num) =>
    Number(num).toLocaleString('id-ID');

  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
        <style>
          body {
            font-family: 'Courier New', monospace;
            font-size: 12px;
            padding: 10px;
            max-width: 280px;
            margin: 0 auto;
          }
          .header {
            text-align: center;
            margin-bottom: 5px;
          }
          .divider {
            border-top: 1px dashed #000;
            margin: 8px 0;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          .text-right {
            text-align: right;
          }
          .text-left {
            text-align: left;
          }
          .text-center {
            text-align: center;
          }
          .bold {
            font-weight: bold;
          }
          .mt-5 {
            margin-top: 5px;
          }
          .mb-5 {
            margin-bottom: 5px;
          }
          .item-details {
            font-size: 11px;
            color: #555;
          }
          .discount {
            color: red;
          }
          .free-item {
            color: green;
          }
          .store-name {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 2px;
          }
          .brand-name {
            font-size: 10px;
            margin-bottom: 2px;
          }
          .since {
            font-size: 9px;
            margin-bottom: 5px;
          }
            .store-logo {
            margin-bottom: 15px;
            }
        </style>
      </head>
      <body>
        <div class="header">
      <img src="https://i.ibb.co.com/xVBX8Sb/logo-struk.png" width="100%"  alt="C/A Perfumery" class="store-logo "                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   >
          <table>
            <tr>
              <td class="text-left">No</td>
              <td class="text-left">:${id || 'T10425090018'}</td>
            </tr>
            <tr>
              <td class="text-left">Waktu Transaksi</td>
              <td class="text-left">:${formatDate()}</td>
            </tr>
          </table>
        </div>

        <div class="divider"></div>

        <table>
          <tr>
            <td class="text-left">Toko</td>
            <td class="text-left">:${header.store || 'TOKO KALASAN (RK)'}</td>
          </tr>
          <tr>
            <td class="text-left">Pelanggan</td>
            <td class="text-left">:${header.customer || 'Imamul haroki'}</td>
          </tr>
        </table>

        <div class="divider"></div>

        ${detail
      .map(
        (item) => `
              <table>
                <tr>
                  <td class="text-left">${item.mtrl_name || '1 mL BACCARAT ROUGE'}</td>
                  <td class="text-right">${formatRupiah((item.price_sell || 0) * (item.outgoing_qty || 0) - (item.discount || 0))}</td>
                </tr>
                <tr>
                  <td class="text-left item-details">${item.outgoing_qty || 1} ${item.unit_code || 'mL'} × ${formatRupiah(item.price_sell || 7000)}</td>
                  ${item.discount > 0 ?
            `<td class="text-right item-details discount">-${formatRupiah(item.discount)}</td>` :
            `<td class="text-right item-details"></td>`
          }
                </tr>
              </table>
            `
      )
      .join('')}
        
        <div class="divider"></div>

        <table>
          <tr>
            <td class="text-left">Sub Total</td>
            <td class="text-right">${formatRupiah(subtotal || 7000)}</td>
          </tr>
          <tr>
            <td class="text-left">Diskon</td>
            <td class="text-right">${formatRupiah(discountTotal || 0)}</td>
          </tr>
          <tr>
            <td class="text-left bold">Total</td>
            <td class="text-right bold">${formatRupiah(total || 7000)}</td>
          </tr>
        </table>

        ${free && free.length > 0 ? `
          <div class="divider"></div>
          <p class="text-center bold free-item">Barang Gratis</p>
          ${free
        .map(
          (item) => `
                <table>
                  <tr>
                    <td class="text-left">${item.mtrl_name || '1 Pcs Botol parfum spray kaca 25 ml'}</td>
                  </tr>
                </table>
              `
        )
        .join('')}
        ` : `
          <div class="divider"></div>
          <p class="text-center bold free-item">Barang Gratis</p>
          <table>
            <tr>
              <td class="text-left">1 Pcs Botol parfum spray kaca 25 ml</td>
            </tr>
          </table>
        `}

        <div class="divider"></div>

        <p class="text-center bold mt-5">Terimakasih Atas Kunjungannya</p>
      </body>
    </html>
  `;

  await Print.printAsync({ html });
};

export default ReceiptsScreen;