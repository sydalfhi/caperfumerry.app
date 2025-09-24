import { View, Text, FlatList, ActivityIndicator, Pressable, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native'
import React, { useState, useMemo, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRiwayat } from '../../../hooks/useRiwayat';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../../../utils/formatCurrency';
import { formatDate } from '../../../utils/formatDate';
import { RiwayatTransaksi } from '../../../types/riwayatType';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../../store/authStore';
import DateTimePicker from '@react-native-community/datetimepicker';

const TransactionsScreen = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const { width } = useWindowDimensions();

  // Deteksi jika perangkat adalah tablet
  const isTablet = width >= 768;

  // Hitung lebar kolom berdasarkan jenis perangkat
  const columnWidths = {
    noDate: isTablet ? width * 0.2 : 120,
    type: isTablet ? width * 0.15 : 90,
    cashier: isTablet ? width * 0.15 : 90,
    payment: isTablet ? width * 0.2 : 110,
    amount: isTablet ? width * 0.15 : 100,
  };

  // State untuk filter dan sorting
  const [sortField, setSortField] = useState('outgoing_date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const { data: dataRiwayat, isLoading: isLoadingRiwayat, isError: isErrorRiwayat, fetchNextPage,
    hasNextPage,
    isFetchingNextPage } = useRiwayat(user?.ware_code || '', startDate, endDate);



  // Gabungkan semua data dari semua halaman
  const allItems = useMemo(() => {
    if (!dataRiwayat?.pages?.length) return [];
    return dataRiwayat.pages.flatMap(page => page.data);
  }, [dataRiwayat]);

  // Ambil data footer dari halaman pertama
  const summaryFooter = useMemo(() => {
    return dataRiwayat?.pages?.[0]?.footer || null;
  }, [dataRiwayat]);

  // Fungsi untuk mengurutkan data
  const sortedData = useMemo(() => {
    if (!allItems.length) return [];

    return [...allItems].sort((a, b) => {
      let valueA, valueB;

      if (sortField === 'trans_amount') {
        valueA = a.trans_amount;
        valueB = b.trans_amount;
      } else if (sortField === 'outgoing_date') {
        valueA = new Date(a.outgoing_date);
        valueB = new Date(b.outgoing_date);
      } else {
        valueA = a[sortField]?.toLowerCase() || '';
        valueB = b[sortField]?.toLowerCase() || '';
      }

      if (valueA < valueB) {
        return sortOrder === 'asc' ? -1 : 1;
      }
      if (valueA > valueB) {
        return sortOrder === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [allItems, sortField, sortOrder]);

  const dataToRender = sortedData; // atau langsung allItems

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderHeaderButton = (field, label) => (
    <Pressable
      onPress={() => handleSort(field)}
      className="flex-row items-center justify-between p-2 bg-gray-100 rounded-lg"
    >
      <Text className={`font-semibold text-gray-700 ${isTablet ? 'text-sm' : 'text-xs'}`}>
        {label}
      </Text>
      {sortField === field && (
        <Ionicons
          name={sortOrder === 'asc' ? 'caret-up' : 'caret-down'}
          size={isTablet ? 16 : 14}
          color="#3b82f6"
        />
      )}
    </Pressable>
  );

  const renderFooter = () => {
    if (!hasNextPage) return null;

    return (
      <View className="items-center py-4 mt-4">
        {isFetchingNextPage ? (
          <ActivityIndicator size="small" color="#3b82f6" />
        ) : (
          <TouchableOpacity
            onPress={handleLoadMore}
            className="px-6 py-3 bg-blue-500 rounded-lg"
          >
            <Text className="font-medium text-white">Muat Lebih Banyak</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderItem = ({ item, index }: { item: RiwayatTransaksi, index: number }) => (
    <Pressable
      onPress={() => router.push(`/tabs/transactions/detail/${item.outgoing_no}`)}
      className={`flex-row py-4 px-2 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-b border-gray-200`}
    >
      {/* Kolom Nomor & Tanggal */}
      <View style={{ width: columnWidths.noDate }} className="flex-shrink-0">
        <Text className={`font-medium text-gray-900 ${isTablet ? 'text-base' : 'text-sm'}`}>
          {item.outgoing_no}
        </Text>
        <Text className={`text-gray-500 mt-1 ${isTablet ? 'text-sm' : 'text-xs'}`}>
          {formatDate(item.outgoing_date)}
        </Text>
      </View>

      {/* Kolom Tipe Transaksi */}
      <View style={{ width: columnWidths.type }} className="justify-center flex-shrink-0">
        <Text className={`text-gray-900 ${isTablet ? 'text-base' : 'text-sm'}`}>
          {item.outgoing_type}
        </Text>
      </View>

      {/* Kolom Kasir */}
      <View style={{ width: columnWidths.cashier }} className="justify-center flex-shrink-0">
        <Text className={`text-gray-900 ${isTablet ? 'text-base' : 'text-sm'}`}>
          {item.cashier}
        </Text>
      </View>

      {/* Kolom Pembayaran */}
      <View style={{ width: columnWidths.payment }} className="justify-center flex-shrink-0">
        <Text className={`text-gray-900 ${isTablet ? 'text-base' : 'text-sm'}`}>
          {item.payment_type}
        </Text>
      </View>

      {/* Kolom Jumlah */}
      <View style={{ width: columnWidths.amount }} className="items-end justify-center flex-shrink-0">
        <Text className={`font-semibold ${isTablet ? 'text-base' : 'text-sm'} ${item.trans_amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {formatCurrency(item.trans_amount)}
        </Text>
      </View>
    </Pressable>
  );

  if (isLoadingRiwayat) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="mt-4 text-gray-600">Memuat data transaksi...</Text>
      </SafeAreaView>
    );
  }

  if (isErrorRiwayat) {
    return (
      <SafeAreaView className="items-center justify-center flex-1 bg-gray-50">
        <View className="p-5 mx-5 bg-red-100 rounded-lg">
          <Ionicons name="alert-circle" size={48} color="#ef4444" className="self-center mb-3" />
          <Text className="text-lg font-semibold text-center text-red-500">Gagal memuat riwayat transaksi</Text>
          <Text className="mt-2 text-center text-red-400">Silakan coba lagi nanti</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 p-4">
        {/* Header */}
        <View className="mb-6">
          <Text className={`font-bold text-gray-900 ${isTablet ? 'text-3xl' : 'text-2xl'}`}>
            Riwayat Transaksi
          </Text>
          <Text className={`text-gray-500 mt-1 ${isTablet ? 'text-base' : 'text-sm'}`}>
            Daftar transaksi terakhir Anda
          </Text>
        </View>

        {/* Filter Section */}
        <View className="p-4 mb-5 bg-white shadow-sm rounded-xl">
          <Text className={`font-semibold text-gray-800 mb-3 ${isTablet ? 'text-lg' : 'text-base'}`}>
            Filter Tanggal:
          </Text>
          <View className="flex-row justify-between">
            <View className="flex-1 mr-2">
              <Pressable
                onPress={() => setShowStartDatePicker(true)}
                className="flex-row items-center justify-between p-3 border border-gray-300 rounded-lg"
              >
                <Text className={startDate ? "text-gray-800" : "text-gray-400"}>
                  {startDate ? formatDate(startDate) : 'Tanggal Mulai'}
                </Text>
                <Ionicons name="calendar" size={18} color="#6b7280" />
              </Pressable>
            </View>
            <View className="flex-1 ml-2">
              <Pressable
                onPress={() => setShowEndDatePicker(true)}
                className="flex-row items-center justify-between p-3 border border-gray-300 rounded-lg"
              >
                <Text className={endDate ? "text-gray-800" : "text-gray-400"}>
                  {endDate ? formatDate(endDate) : 'Tanggal Akhir'}
                </Text>
                <Ionicons name="calendar" size={18} color="#6b7280" />
              </Pressable>
            </View>
          </View>

          {(startDate || endDate) && (
            <TouchableOpacity
              onPress={() => {
                setStartDate(null);
                setEndDate(null);
              }}
              className="flex-row items-center justify-center p-2 mt-3 bg-red-100 rounded-lg"
            >
              <Ionicons name="close-circle" size={16} color="#ef4444" />
              <Text className="ml-1 text-red-600">Hapus Filter</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Date Pickers */}
        {showStartDatePicker && (
          <DateTimePicker
            value={startDate || new Date()}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowStartDatePicker(false);
              if (selectedDate) setStartDate(selectedDate);
            }}
          />
        )}

        {showEndDatePicker && (
          <DateTimePicker
            value={endDate || new Date()}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowEndDatePicker(false);
              if (selectedDate) setEndDate(selectedDate);
            }}
          />
        )}

        {/* Table Container */}
        <View className="flex-1 overflow-hidden bg-white shadow-sm rounded-xl">
          {/* Table Header */}
          <View className="flex-row px-2 py-3 bg-gray-100 border-b border-gray-200">
            <View style={{ width: columnWidths.noDate }} className="flex-shrink-0">
              {renderHeaderButton('outgoing_date', 'Tanggal/No')}
            </View>
            <View style={{ width: columnWidths.type }} className="flex-shrink-0">
              {renderHeaderButton('outgoing_type', 'Tipe')}
            </View>
            <View style={{ width: columnWidths.cashier }} className="flex-shrink-0">
              {renderHeaderButton('cashier', 'Kasir')}
            </View>
            <View style={{ width: columnWidths.payment }} className="flex-shrink-0">
              {renderHeaderButton('payment_type', 'Pembayaran')}
            </View>
            <View style={{ width: columnWidths.amount }} className="items-end flex-shrink-0">
              {renderHeaderButton('trans_amount', 'Jumlah')}
            </View>
          </View>

          {/* Transaction List */}
          {dataToRender.length > 0 ? (
            <>
              <FlatList
                data={dataToRender}
                renderItem={renderItem}
                keyExtractor={(item) => item.outgoing_no}
                onEndReached={handleLoadMore}
                onEndReachedThreshold={0.5}
                ListFooterComponent={renderFooter}
                contentContainerStyle={{
                  flexGrow: 1,
                }}
                showsVerticalScrollIndicator={true}
              />
              {/* Rekap Transaksi */}
              {summaryFooter && (
                <View className="p-4 mt-4 bg-white shadow-sm rounded-xl">
                  <Text className={`font-semibold text-gray-800 ${isTablet ? 'text-lg' : 'text-base'}`}>
                    Rekap Transaksi
                  </Text>
                  <View className="flex-row justify-between mt-2">
                    <Text className={`text-gray-600 ${isTablet ? 'text-base' : 'text-sm'}`}>
                      Total Transaksi:
                    </Text>
                    <Text className={`font-medium text-gray-900 ${isTablet ? 'text-base' : 'text-sm'}`}>
                      {summaryFooter.total_trans} transaksi
                    </Text>
                  </View>
                  <View className="flex-row justify-between mt-1">
                    <Text className={`text-gray-600 ${isTablet ? 'text-base' : 'text-sm'}`}>
                      Grand Total:
                    </Text>
                    <Text className={`font-semibold text-green-600 ${isTablet ? 'text-base' : 'text-sm'}`}>
                      {formatCurrency(summaryFooter.grand_total)}
                    </Text>
                  </View>
                </View>
              )}

            </>

          ) : (
            <View className="items-center justify-center py-10">
              <Ionicons name="receipt-outline" size={48} color="#9ca3af" />
              <Text className="mt-3 text-gray-500">Tidak ada data transaksi</Text>
              {(startDate || endDate) && (
                <Text className="mt-1 text-sm text-gray-400">Coba ubah filter tanggal</Text>
              )}
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default TransactionsScreen;