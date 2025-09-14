



import React, { use } from "react";
import { View, ScrollView, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import Background from "../../../assets/image/Backround.svg";
import Menu from "../../../assets/icon/Menu.svg";
import User from "../../../assets/icon/User.svg";
import Box from "../../../assets/icon/Box.svg";
import Wallet from "../../../assets/icon/Wallet.svg";
import More from "../../../assets/icon/More.svg";
import { getDeviceWidth } from "../../../utils/dimensions";
import SectionTitle from "../../../components/elements/SectionTitle";
import { Link } from "expo-router";
import FlexRow from "../../../components/fragments/FlexRow";
import { StatusBar } from "expo-status-bar";
import { useLastFiveTransaction } from "../../../hooks/useRiwayat";
import { formatDateIndonesia } from "../../../utils/formatDate";
import { useAuthStore } from "../../../store/authStore";
import { Ionicons } from '@expo/vector-icons';
import { useTodayTransaction } from "../../../hooks/useTransaction";

export default function HomeScreen() {
  const width = getDeviceWidth();
  const { user } = useAuthStore();
  // user?.ware_code || ''

  const menuItems = [
    { icon: <Box width={43} height={40} />, title: "Check Stok" },
    { icon: <Wallet width={43} height={40} />, title: "Bill Pay" },
    { icon: <More width={43} height={40} />, title: "More" }
  ];

  const { data: transactions, isLoading: isLoadingTransaction, isError: isErrorTransaction } = useLastFiveTransaction(user?.ware_code || '');
  const { data: pendapatan, isLoading: isLoadingPendapatan, isError: isErrorPendapatan } = useTodayTransaction({
    wareCode: user?.ware_code || '',
  });

  const transaksiHariIni = pendapatan?.data?.[0];

  const transAmount = transaksiHariIni?.trans_amount ?? 0;
  const totalTrans = transaksiHariIni?.total_trans ?? 0;

  // Format rupiah
  const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);


  return (
    <ScrollView className="bg-white">

      <View>
        <View className="relative mb-0 ">
          <Background className="relative z-10" width={width} height={width} />

          <View className="absolute top-20 left-1/2 -translate-x-1/2  z-[100] w-[100vw] px-8 py-2 bg-red-500/0 ">

            <FlexRow className="relative items-center justify-between">
              {/* <Menu className="" width={27} height={27} /> */}

              <Text className="font-medium text-white">
                {formatDateIndonesia(new Date().toISOString())}
              </Text>
              <Link href="/customer" asChild>
                <User className="" width={27} height={27} />
              </Link>
            </FlexRow>
          </View>

          <View className="absolute top-0 -left-[100px] rounded-full w-[280px] h-[280px] bg-white/10 blur-xl"></View>
          <View className="absolute -top-[120px] -right-[120px] rounded-full w-[280px] h-[280px] bg-white/10 blur-xl"></View>
          <View className="absolute z-30 -top-[180px] -left-[100px] rounded-full w-[280px] h-[280px] bg-black"></View>
          <View className="absolute z-30 -top-[90px] -right-[90px] rounded-full w-[200px] h-[200px] bg-black"></View>

          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[100vw] h-[340px] backdrop-blur-3xl"></View>
          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[350px] h-[300px] bg-red-500/0">
            <View className="relative flex flex-col items-center justify-center w-full h-full">
              <Text className="mb-2 text-lg font-semibold text-center text-white">Today's Income (Rp)</Text>

              {isLoadingPendapatan ? (
                <Text className="mt-4 text-2xl text-white">Loading...</Text>
              ) : isErrorPendapatan ? (
                <Text className="mt-4 text-2xl text-red-400">Error fetching data</Text>
              ) : (
                <>
                  <Text className="mt-2 text-5xl font-extrabold text-center text-white">{formatRupiah(transAmount)}</Text>

                  <View className="px-4 py-3 mt-6 bg-white/20 rounded-xl">
                    <Text className="mb-1 text-sm text-center text-white">Product Sold</Text>
                    <Text className="text-2xl font-bold text-center text-white">{totalTrans}</Text>
                  </View>
                </>
              )}
            </View>

          </View>
        </View>

        <View className="px-6">
          {/* service */}
          <View>
            <SectionTitle
              title="Service"
              className="mb-4 "
            />


            <FlexRow className="justify-between gap-1">
              {menuItems.map((item, index) => (
                <View key={index} className="w-[32%] h-[150px] bg-black rounded-md my-2">
                  <View className="relative w-full h-[100px] ">

                    <View className="absolute z-20 flex items-center justify-center scale-150 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 ">
                      {item.icon}
                    </View>

                  </View>
                  <Text className="mt-2 text-lg font-semibold text-center text-white">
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
              <Link href="/tabs/transactions" className="font-medium text-blue-600">Show All</Link>
            </FlexRow>

            {isLoadingTransaction ? (
              <ActivityIndicator size="small" className="my-4" />
            ) : isErrorTransaction ? (
              <Text className="text-red-500">Failed to load transactions</Text>
            ) : (
              transactions?.map((transaction: any) => (
                <View key={transaction.outgoing_no} className="flex-row items-center p-4 mb-3 bg-white border border-gray-100 shadow-sm rounded-xl">
                  <View className="items-center justify-center w-12 h-12 mr-3 rounded-lg"
                    style={{ backgroundColor: '#353535' }}>
                    {transaction.payment_type === 'Cash' ? (
                      <Ionicons name="cash-outline" size={24} color="white" />
                    ) : transaction.payment_type === 'Point' ? (
                      <Ionicons name="trophy-outline" size={24} color="white" />
                    ) : transaction.payment_type === 'Referral' ? (
                      <Ionicons name="people-outline" size={24} color="white" />
                    ) : (
                      <Ionicons name="receipt-outline" size={24} color="white" />
                    )}
                  </View>

                  <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-800">
                      {transaction.outgoing_type}
                    </Text>
                    <Text className="mt-1 text-xs text-gray-500">
                      {transaction.outgoing_date}
                    </Text>
                    <Text className="mt-1 text-xs text-gray-400">
                      Kasir: {transaction.cashier}
                    </Text>
                  </View>

                  <View className="items-end">
                    <Text
                      className={`text-base font-semibold ${transaction.trans_amount > 0 ? 'text-green-600' : 'text-red-500'}`}
                    >
                      {transaction.payment_type === 'Point'
                        ? `${transaction.trans_payment} Points`
                        : `Rp${transaction.trans_amount.toLocaleString('id-ID')}`
                      }
                    </Text>
                    <Text className="mt-1 text-xs text-gray-500">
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
