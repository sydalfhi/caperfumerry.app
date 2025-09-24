



import React, { use, useState } from "react";
import { View, ScrollView, Text, TouchableOpacity, ActivityIndicator, useWindowDimensions, RefreshControl } from "react-native";


import Menu from "../../../assets/icon/Menu.svg";
import User from "../../../assets/icon/User.svg";
import Box from "../../../assets/icon/Box.svg";
import Wallet from "../../../assets/icon/Wallet.svg";
import More from "../../../assets/icon/More.svg";

import SectionTitle from "../../../components/elements/SectionTitle";
import { Link } from "expo-router";
import FlexRow from "../../../components/fragments/FlexRow";

import { useLastFiveTransaction } from "../../../hooks/useRiwayat";
import { formatDateIndonesia } from "../../../utils/formatDate";
import { useAuthStore } from "../../../store/authStore";
import { Ionicons } from '@expo/vector-icons';
import { useTodayTransaction } from "../../../hooks/useTransaction";


export default function HomeScreen() {
  const { width, height } = useWindowDimensions();

  const isTablet = width >= 768;
  const { user } = useAuthStore();
  // user?.ware_code || ''


  const scaleSize = (size) => isTablet ? size * 1.5 : size;
  const scaleText = (size) => isTablet ? size + 4 : size;

  const menuItems = [
    { icon: <Box width={scaleSize(43)} height={scaleSize(40)} />, title: "Check Stok" },
    { icon: <Wallet width={scaleSize(43)} height={scaleSize(40)} />, title: "Bill Pay" },
    { icon: <More width={scaleSize(43)} height={scaleSize(40)} />, title: "More" }
  ];

  const [refreshing, setRefreshing] = useState(false);

  // Asumsikan hook Anda menggunakan TanStack Query
  const {
    data: transactions,
    isLoading: isLoadingTransaction,
    isError: isErrorTransaction,
    refetch: refetchTransactions
  } = useLastFiveTransaction(user?.ware_code || '');

  const {
    data: pendapatan,
    isLoading: isLoadingPendapatan,
    isError: isErrorPendapatan,
    refetch: refetchPendapatan
  } = useTodayTransaction({
    wareCode: user?.ware_code || '',
  });

  const onRefresh = async () => {
    setRefreshing(true);

    try {
      // Refetch data secara parallel
      await Promise.all([
        refetchPendapatan(),
        refetchTransactions()
      ]);

    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  };


  const transaksiHariIni = pendapatan?.data?.[0];

  const transAmount = transaksiHariIni?.trans_amount ?? 0;
  const totalTrans = transaksiHariIni?.total_trans ?? 0;

  // Format rupiah
  const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);



  return (
    <ScrollView
      className="bg-white"
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#3B82F6']} // Warna loading (biru)
          tintColor="#3B82F6"
        />
      }
    >
      <View>
        <View className="w-full h-[30%] bg-black relative">
          {/* view tanggal */}
          <FlexRow className="relative items-center justify-between m-10 z-[200]">
            <Text className={`font-medium text-white ${isTablet ? 'text-lg' : 'text-base'}`}>
              {formatDateIndonesia(new Date().toISOString())}
            </Text>
            <Link href="/customer">
              <TouchableOpacity>
                <User width={scaleSize(27)} height={scaleSize(27)} />
              </TouchableOpacity>
            </Link>

          </FlexRow>


          {/*  */}
          {/* Background elements with responsive sizing */}
          <View className={`absolute top-0 -left-[100px] rounded-full ${isTablet ? 'w-[380px] h-[380px]' : 'w-[280px] h-[280px]'} bg-white/10 blur-xl`}></View>
          <View className={`absolute -top-[120px] -right-[120px] rounded-full ${isTablet ? 'w-[380px] h-[380px]' : 'w-[280px] h-[280px]'} bg-white/10 blur-xl`}></View>

          <View className={`absolute z-30 -top-[180px] -left-[100px] rounded-full ${isTablet ? 'w-[380px] h-[380px]' : 'w-[280px] h-[280px]'} bg-black`}></View>
          <View className={`absolute z-30 -top-[90px] -right-[90px] rounded-full ${isTablet ? 'w-[280px] h-[280px]' : 'w-[200px] h-[200px]'} bg-black`}></View>

          <View className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[100vw] ${isTablet ? 'h-[440px]' : 'h-[340px]'} backdrop-blur-3xl`}></View>

          <View className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40  mt-5`}>
            <View className="relative flex flex-col items-center justify-center w-full h-full">
              <Text className={`mb-2  font-semibold text-center text-white`}>Today's Income (Rp)</Text>

              {isLoadingPendapatan ? (
                <Text className={`mt-4 text-xl text-white`}>Loading...</Text>
              ) : isErrorPendapatan ? (
                <Text className={`mt-4 text-lg text-red-400`}>Error fetching data</Text>
              ) : (
                <>
                  <Text className={`mt-2 font-extrabold text-center text-white ${isTablet ? 'text-8xl' : 'text-7xl'}`}>{formatRupiah(transAmount)}</Text>

                  <View className="px-4 py-3 mt-6 rounded-xl">
                    <Text className={`text-center text-white capitalize ${isTablet ? 'text-base' : 'text-sm'}`}>Total Transaksi hari ini: {totalTrans}</Text>
                  </View>
                </>
              )}
            </View>
          </View>
        </View>


        <View className={`mt-10 ${isTablet ? 'px-10' : 'px-6'}`}>
          {/* service */}
          <View>
            <SectionTitle
              title="Service"
              className="mb-4"
            />

            <FlexRow className="justify-between gap-1">
              {menuItems.map((item, index) => (
                <View key={index} className={`${isTablet ? 'w-[32%] h-[200px]' : 'w-[32%] h-[150px]'} bg-black rounded-md my-2`}>
                  <View className="relative w-full h-[100px]">
                    <View className="absolute z-20 flex items-center justify-center scale-150 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                      {item.icon}
                    </View>
                  </View>
                  <Text className={`mt-2 text-center text-white ${isTablet ? 'text-xl font-bold' : 'text-lg font-semibold'}`}>
                    {item.title}
                  </Text>
                </View>
              ))}
            </FlexRow>
          </View>

          {/* Last Transaction */}
          <View className="mt-7">
            <FlexRow className="items-center justify-between mb-5">
              <SectionTitle title="Recent Transaction" />
              <Link href="/tabs/transactions" className={`font-medium text-blue-600 ${isTablet ? 'text-lg' : ''}`}>Show All</Link>
            </FlexRow>

            {isLoadingTransaction ? (
              <ActivityIndicator size="small" className="my-4" />
            ) : isErrorTransaction ? (
              <Text className="text-red-500">Failed to load transactions</Text>
            ) : (
              transactions?.map((transaction: any) => (
                <View key={transaction.outgoing_no} className={`flex-row items-center p-4 mb-3 bg-white border border-gray-100 shadow-sm rounded-xl ${isTablet ? 'p-5' : ''}`}>
                  <View className={`items-center justify-center mr-3 rounded-lg ${isTablet ? 'w-16 h-16' : 'w-12 h-12'}`}
                    style={{ backgroundColor: '#353535' }}>
                    {transaction.payment_type === 'Cash' ? (
                      <Ionicons name="cash-outline" size={isTablet ? 30 : 24} color="white" />
                    ) : transaction.payment_type === 'Point' ? (
                      <Ionicons name="trophy-outline" size={isTablet ? 30 : 24} color="white" />
                    ) : transaction.payment_type === 'Referral' ? (
                      <Ionicons name="people-outline" size={isTablet ? 30 : 24} color="white" />
                    ) : (
                      <Ionicons name="receipt-outline" size={isTablet ? 30 : 24} color="white" />
                    )}
                  </View>

                  <View className="flex-1">
                    <Text className={`text-gray-800 ${isTablet ? 'text-lg font-bold' : 'text-base font-semibold'}`}>
                      {transaction.outgoing_type}
                    </Text>
                    <Text className={`mt-1 text-gray-500 ${isTablet ? 'text-sm' : 'text-xs'}`}>
                      {transaction.outgoing_date}
                    </Text>
                    <Text className={`mt-1 text-gray-400 ${isTablet ? 'text-sm' : 'text-xs'}`}>
                      Kasir: {transaction.cashier}
                    </Text>
                  </View>

                  <View className="items-end">
                    <Text
                      className={`${isTablet ? 'text-lg font-bold' : 'text-base font-semibold'} ${transaction.trans_amount > 0 ? 'text-green-600' : 'text-red-500'}`}
                    >
                      {transaction.payment_type === 'Point'
                        ? `${transaction.trans_payment} Points`
                        : `Rp${transaction.trans_amount.toLocaleString('id-ID')}`
                      }
                    </Text>
                    <Text className={`mt-1 text-gray-500 ${isTablet ? 'text-sm' : 'text-xs'}`}>
                      {transaction.payment_type}
                    </Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
