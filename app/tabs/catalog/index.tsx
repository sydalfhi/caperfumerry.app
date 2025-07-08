import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Modal,
  Pressable,
  Dimensions,
  Animated,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import KategoriHorizontal from '../../../components/fragments/KategoriHorizontal';
import { useBarangKategori } from '../../../hooks/useBarangKategori';
import KategoriHorizontalPlaceholder from '../../../components/fragments/KategoriHorizontalPlaceholder';

import { useBarangList } from '../../../hooks/useBarangList';

import { formatCurrency } from '../../../utils/formatCurrency';
import { useShallow } from 'zustand/react/shallow';
import { useAuthStore } from '../../../store/authStore';
import { useCartStore } from '../../../store/cartStore';

const screenHeight = Dimensions.get('window').height;


const CatalogScreen = () => {
  const { user } = useAuthStore();
  // user?.ware_code || ''


  const [items, addToCart] = useCartStore(
    useShallow((state) => [state.items, state.addToCart])
  );
  console.log("🚀 ~ CatalogScreen ~ items:", items)

  const { data: kategoriList, isLoading: kategoriListLoading, isError: kategoriListError } = useBarangKategori(user?.ware_code || '');


  const router = useRouter();
  const handleKategoriPress = (id: string, nama: string) => {
    console.log(`Kategori dipilih: ${nama} (ID: ${id})`);
  };



  const {
    data,
    isLoading: barangListLoading,
    isError: barangListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useBarangList(user?.ware_code || '');


  // Untuk render data
  const allItems = data?.pages.flatMap(page => page.items) || [];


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




  const [selectedItem, setSelectedItem] = useState({
    mtrl_code: '',
    mtrl_name: '',
    mtrl_category: '',
    harga_modal: 0,
    harga_jual: 0,
    satuan: 'mL',
    jumlah: 0,
    diskon: 0,
    subTotal: 0,
    description: '',
  });



  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;
  const [quantity, setQuantity] = useState(0);
  const [discount, setDiscount] = useState(0);

  const updateSubTotal = useCallback((qty: number, disc: number) => {
    const total = qty * selectedItem.harga_jual;
    const discountAmount = total * (disc / 100);
    const subTotal = total - discountAmount;

    setSelectedItem(prev => {
      if (prev.jumlah === qty && prev.diskon === disc && prev.subTotal === subTotal) {
        return prev;
      }
      return {
        ...prev,
        jumlah: qty,
        diskon: disc,
        subTotal,
      };
    });
  }, [selectedItem.harga_jual]);


  const handleIncrement = useCallback(() => {
    if (quantity < 1000) {
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      updateSubTotal(newQuantity, discount);
    }
  }, [quantity, discount, updateSubTotal]);

  const handleDecrement = useCallback(() => {
    if (quantity > 0) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      updateSubTotal(newQuantity, discount);
    }
  }, [quantity, discount, updateSubTotal]);


  const handleDiscountChange = (text: string) => {
    const num = parseInt(text) || 0;
    if (num >= 0 && num <= 100) {
      setDiscount(num);
      updateSubTotal(quantity, num);
    }
  };

  const handleQuantityChange = (text: string) => {
    const num = parseInt(text) || 0;
    if (num >= 0 && num <= 1000) {
      setQuantity(num);
      updateSubTotal(num, discount);
    }
  };

  const openModal = (item: any) => {
    setSelectedItem({
      ...item,
      jumlah: 0,
      diskon: 0,
      subTotal: 0,
      description: '',
    });
    setQuantity(0);
    setDiscount(0);
    setModalVisible(true);

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: screenHeight,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => setModalVisible(false));
  };

  let conter = 0;
  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      className="px-2 pb-1 mb-2 bg-white rounded-xl"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      }}
      onPress={() => openModal(item)}
    >
      <View className="flex-row items-center p-2 mb-3 bg-white rounded-xl">
        <View className="items-center justify-center w-12 h-12 mr-3 rounded-full bg-primary/15">
          <Text className="text-xl">{++conter}</Text>
        </View>

        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800">{item.mtrl_name}</Text>
          <Text className="text-sm text-gray-400">{item.mtrl_code}</Text>

          <View className="flex-row items-center justify-between mt-2">
            <View className="px-3 py-1 rounded-full bg-primary/15">
              <Text className="text-xs font-medium text-black">
                Kategori: {item.mtrl_category}
              </Text>
            </View>
            <Text className="text-base font-bold text-black">
              {formatCurrency(item.harga_jual)}/{item.satuan}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const handleAddToCart = () => {
    if (quantity <= 0) {
      Alert.alert('Error', 'Jumlah tidak boleh kosong');
      return;
    }

    const cartItem = {
      ...selectedItem,
      jumlah: quantity,
      diskon: discount,
      subTotal: selectedItem.harga_jual * quantity * (1 - discount / 100),
    };

    addToCart(cartItem);
    Alert.alert('Sukses', 'Item berhasil ditambahkan ke keranjang');
    closeModal();
  };

  return (
    <SafeAreaView className="flex-1 bg-gray">
      {/* <StatusBar style="dark" /> */}

      {items.length > 0 && (
        <Animated.View
          className='absolute z-10 bottom-4 left-4 right-4'
        // entering={FadeInUp.duration(300)}
        // exiting={FadeOutDown.duration(300)}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            className='flex flex-row items-center justify-between w-full p-3 shadow-lg bg-primary rounded-xl'
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
              elevation: 5,
            }}
            onPress={() => router.push("/cart")}
          >
            <View className='flex flex-row items-center'>
              <View className='items-center justify-center w-6 h-6 mr-2 bg-white rounded-full'>
                <Text className='text-xs font-bold text-primary'>{items.length}</Text>
              </View>
              <Text className='text-sm font-bold text-white'>
                {items.length} {items.length > 1 ? 'items' : 'item'} di keranjang
              </Text>
            </View>

            <View className='flex flex-row items-center'>
              <Text className='mr-2 text-sm font-semibold text-white'>
                {formatCurrency(items.reduce((total, item) => total + item.subTotal, 0))}
              </Text>

              <Feather name="chevron-right" size={20} color="white" />
            </View>
          </TouchableOpacity>
        </Animated.View>
      )}


      <View className="flex-1 ">
        <View className="px-5 mb-4">
          <Text className="text-2xl font-bold text-gray-900">Katalog Parfum</Text>
          <Text className="text-gray-500">Temukan aroma favorit Anda</Text>
        </View>

        {kategoriList && (
          <View className="flex-row items-center mb-5">
            {kategoriListError ? (
              <View className="p-4 mx-4 my-2 rounded-md">
                <Text className="font-medium text-yellow-800">
                  Terjadi kesalahan pada Koneksi Anda, silahkan coba lagi.
                </Text>
              </View>
            ) : kategoriListLoading ? (
              <KategoriHorizontalPlaceholder />
            ) : (
              <KategoriHorizontal
                kategoriList={kategoriList}
                onKategoriPress={handleKategoriPress}
              />
            )}
          </View>
        )}



        <View className="w-full h-full ">
          {barangListError ? (
            <View className="p-4 mx-4 my-2 bg-yellow-100 border-l-4 border-yellow-500 rounded-md">
              <Text className="font-medium text-yellow-800">
                Terjadi kesalahan pada Koneksi Anda, silahkan coba lagi.
              </Text>
            </View>
          ) : barangListLoading ? (
            <Text>Loading...</Text>
          ) : allItems.length === 0 ? ( // Tambahkan pengecekan data kosong
            <Text className="text-center text-gray-500">Tidak ada barang</Text>
          ) : (
            <View className="flex-1 p-5">
              {barangListError ? (
                <View className="p-4 mx-4 my-2 bg-yellow-100 border-l-4 border-yellow-500 rounded-md">
                  <Text className="font-medium text-yellow-800">
                    Terjadi kesalahan pada Koneksi Anda, silahkan coba lagi.
                  </Text>
                </View>
              ) : barangListLoading ? (
                <ActivityIndicator size="large" className="flex-1" />
              ) : allItems.length === 0 ? (
                <Text className="py-10 text-center text-gray-500">Tidak ada barang</Text>
              ) : (
                <FlatList
                  data={allItems}
                  renderItem={renderItem}
                  keyExtractor={(item) => item.mtrl_code}
                  onEndReached={handleLoadMore}
                  onEndReachedThreshold={0.5}
                  ListFooterComponent={renderFooter}
                  contentContainerStyle={{
                    flexGrow: 1,
                    paddingBottom: 30
                  }}
                  showsVerticalScrollIndicator={true}
                />
              )}
            </View>
          )}
        </View>
      </View>

      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View className="flex-1 bg-black/30">
          <Pressable className="flex-1" onPress={closeModal} />

          <Animated.View
            className="w-full px-6 pt-6 pb-8 bg-white rounded-t-3xl"
            style={{
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim,
            }}
          >
            <TouchableOpacity
              onPress={closeModal}
              className="absolute z-10 p-2 top-4 right-4"
            >
              <View className="items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                <Text className="text-lg text-gray-500">×</Text>
              </View>
            </TouchableOpacity>

            <View className="flex-row items-start mb-5">
              <View className="items-center justify-center w-16 h-16 mr-4 bg-purple-100 rounded-xl">
                <Text className="text-2xl">💎</Text>
              </View>

              <View className="flex-1">
                <Text className="text-xl font-bold text-gray-900">{selectedItem.mtrl_name}</Text>
                <Text className="text-sm text-gray-500">{selectedItem.mtrl_code}</Text>
                <Text className="mt-1 text-sm font-medium text-gray-700">
                  {formatCurrency(selectedItem.harga_jual)}/{selectedItem.satuan}
                </Text>
              </View>
            </View>

            <View className="mb-6">
              <Text className="mb-2 text-gray-700">Kategori: {selectedItem.mtrl_category}</Text>

              <View className="mb-4">
                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-gray-700">Jumlah ({selectedItem.satuan})</Text>
                  <View className="flex-row items-center w-1/2">
                    <TouchableOpacity
                      className="px-3 py-2 bg-gray-200 rounded-l-md"
                      onPress={handleDecrement}
                      disabled={quantity <= 0}
                    >
                      <Text className={`${quantity <= 0 ? 'text-gray-400' : 'text-gray-700'}`}>-</Text>
                    </TouchableOpacity>
                    <TextInput
                      className="flex-1 px-3 py-2 text-center text-gray-800 border-t border-b border-gray-300"
                      value={quantity.toString()}
                      onChangeText={handleQuantityChange}
                      keyboardType="numeric"
                    />
                    <TouchableOpacity
                      className="px-3 py-2 bg-gray-200 rounded-r-md"
                      onPress={handleIncrement}
                    >
                      <Text className="text-gray-700">+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View className="flex-row items-center justify-between mb-3">
                  <Text className="text-gray-700">Diskon (%)</Text>
                  <TextInput
                    className="w-[73%] px-3 py-2 text-right text-gray-800 border border-gray-300 rounded-md"
                    value={discount.toString()}
                    onChangeText={handleDiscountChange}
                    keyboardType="numeric"
                    placeholder="0"
                  />
                </View>

                <View className="flex-row items-center justify-between pt-3 mt-4 border-t border-gray-200">
                  <Text className="text-lg font-medium text-gray-700">Sub Total</Text>
                  <Text className="text-lg font-bold text-primary">
                    {formatCurrency(selectedItem.subTotal)}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={handleAddToCart}
              className={`w-full py-3 rounded-lg ${quantity > 0 ? 'bg-primary' : 'bg-gray-300'}`}
              disabled={quantity <= 0}
            >
              <Text className="font-bold text-center text-white">Tambahkan ke Keranjang</Text>
            </Pressable>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CatalogScreen;