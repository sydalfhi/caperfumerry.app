
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Link, useRouter } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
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
  ScrollView,
  RefreshControl,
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
import { queryClient } from '../../../lib/query';
import { debounce } from '../../../utils/debounce';
import useCheckoutStore from '../../../store/checkoutStore';
const screenHeight = Dimensions.get('window').height;


const CatalogScreen = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const [listKey, setListKey] = useState(1);
  const [selectedKategoriId, setSelectedKategoriId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const { data: kategoriList, isLoading: kategoriListLoading, isError: kategoriListError } = useBarangKategori(user?.ware_code || '');
  const allCategory = { cat_id: 0, cat_name: 'Semua' }; // id 0 untuk kategori "Semua"

  const kategoriWithAll = kategoriList?.data
    ? [allCategory, ...kategoriList.data]
    : [allCategory];


  const [id_where_get_from_scan, setIdWhereGetFromScan] = useCheckoutStore(
    useShallow((state) => [
      state.id_where_get_from_scan,
      state.setIdWhereGetFromScan,
    ])
  );

  const [items, addToCart] = useCartStore(
    useShallow((state) => [state.items, state.addToCart])
  );
  const {
    data,
    isLoading: barangListLoading,
    isError: barangListError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch: refetchBarangList,
  } = useBarangList(user?.ware_code || '', selectedKategoriId, id_where_get_from_scan, debouncedQuery);




  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setIdWhereGetFromScan('');
    refetchBarangList().finally(() => {
      setRefreshing(false);
    });
  }, [refetchBarangList]);

  const handleKategoriPress = (id: number, nama: string) => {
    setSelectedKategoriId(id === 0 ? '' : id.toString());
    queryClient.cancelQueries(['barangList', user?.ware_code, selectedKategoriId]);
    setSelectedKategoriId(id === 0 ? '' : id.toString());
    queryClient.invalidateQueries(['barangList', user?.ware_code, id === 0 ? '' : id.toString()]);
  };

  const allItems = data?.pages.flatMap(page => page.items) || [];

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return allItems;

    return allItems.filter((item) =>
      item.mtrl_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, allItems]);

  useEffect(() => {
    const runDebounce = debounce((text: string) => {
      setDebouncedQuery(text);
    }, 1000); // 500ms delay

    runDebounce(searchQuery);

  }, [searchQuery]);

  useEffect(() => {
    queryClient.invalidateQueries(['barangList', user?.ware_code, selectedKategoriId, debouncedQuery]);
  }, [selectedKategoriId, debouncedQuery]);


  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const renderFooter = () => {
    if (data && !hasNextPage || data.pages[0].items.length <= 1) return null;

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
    const newQuantity = (quantity || 0) + 1;
    if (newQuantity <= 1000) {
      setQuantity(newQuantity);
      updateSubTotal(newQuantity, discount);
    }
  }, [quantity, discount, updateSubTotal]);

  const handleDecrement = useCallback(() => {
    const newQuantity = Math.max(0, (quantity || 0) - 1);
    setQuantity(newQuantity);
    updateSubTotal(newQuantity, discount);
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
    setIdWhereGetFromScan('');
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

  const isTablet = () => {
    const { width } = Dimensions.get('window');

    if (width >= 768) {
      return true; // Lebar layar 768dp atau lebih dianggap tablet
    }
    return false; // Lebar layar 600dp atau lebih dianggap tablet
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      className="px-3 py-3 mb-3 bg-white rounded-xl"
      style={{
        shadowColor: '#357ABD',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 5,
        borderLeftWidth: 4,
        borderLeftColor: '#357ABD',
        marginHorizontal: isTablet() ? 1 : 0,
        width: isTablet() ? '48%' : '100%'
      }}
      onPress={() => openModal(item)}
    >
      <View className="flex-row items-center">
        <View className="items-center justify-center w-10 h-10 mr-4 rounded-full bg-blue-50">
          <Ionicons name="cube-outline" size={22} color="#357ABD" />
        </View>

        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-800" numberOfLines={1}>
            {item.mtrl_name}
          </Text>
          <Text className="mt-1 text-xs text-gray-500" numberOfLines={1}>
            {item.mtrl_code}
          </Text>

          <View className="flex-row items-center justify-between mt-3">
            <View className="px-2 py-1 rounded-md bg-blue-50">
              <Text className="text-xs font-medium text-blue-700">
                {item.mtrl_category}
              </Text>
            </View>
            <Text className="text-sm font-bold text-blue-800">
              {formatCurrency(item.harga_jual)}/{item.satuan}
            </Text>
          </View>
        </View>

        <View className="ml-2">
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </View>
      </View>
    </TouchableOpacity>
  );

  const handleAddToCart = () => {
    if (quantity <= 0) {
      Alert.alert('Error', 'Jumlah tidak boleh kosong');
      return;
    }
    // return;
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
    <SafeAreaView className="flex-1 mt-2 bg-gray">
      {items.length > 0 && (
        <Animated.View
          className='absolute z-10 bottom-4 left-4 right-4'
        >
          <TouchableOpacity
            activeOpacity={0.8}
            className='flex flex-row items-center justify-between w-full px-4 py-3 bg-blue-600 rounded-xl'
            style={{
              shadowColor: '#2563EB',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
            onPress={() => router.push("/cart")}
          >
            <View className='flex flex-row items-center'>
              <View className='items-center justify-center w-6 h-6 mr-3 bg-white rounded-full'>
                <Text className='text-xs font-bold text-blue-600'>{items.length}</Text>
              </View>
              <Text className='text-sm font-semibold text-white'>
                Lihat Keranjang
              </Text>
            </View>

            <View className='flex flex-row items-center'>
              <Text className='mr-2 text-sm font-semibold text-white'>
                {formatCurrency(items.reduce((total, item) => total + item.subTotal, 0))}
              </Text>
              <Feather name="shopping-cart" size={18} color="white" />
            </View>
          </TouchableOpacity>
        </Animated.View>
      )}


      <View className="flex-1 ">
        <View className="px-5 mb-4">
          <Text className="text-2xl font-bold text-gray-900">Katalog Parfum</Text>
          <Text className="text-gray-500">Temukan aroma favorit Anda</Text>
        </View>
        <View className="flex-row items-center px-5 mb-1">
          <View className="flex-1 mr-2">
            <TextInput
              className="w-full px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg"
              placeholder="Cari parfum berdasarkan nama"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <Link
            href="/tabs/catalog/scanbarcode"
            className="items-center justify-center w-10 h-10 bg-white border border-gray-300 rounded-lg"
          >
            <View className='items-center justify-center w-full h-full '>
              <Ionicons name="barcode-outline" size={22} color="#4B5563" />
            </View>
          </Link>

        </View>
        <View className='px-5 mb-4'>

          {(id_where_get_from_scan || searchQuery) && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setIdWhereGetFromScan('');
              }}
              className="flex-row items-center justify-center p-2 mt-3 bg-red-100 rounded-lg"
            >
              <Ionicons name="close-circle" size={16} color="#ef4444" />
              <Text className="ml-1 text-red-600">Hapus Filter</Text>
            </TouchableOpacity>
          )}

        </View>

        {kategoriList && (
          <View className="mb-5">
            {kategoriListError ? (
              <View className="p-4 mx-4 my-2 rounded-md bg-yellow-50">
                <Text className="font-medium text-yellow-800">
                  Terjadi kesalahan pada Koneksi Anda, silahkan coba lagi.
                </Text>
              </View>
            ) : kategoriListLoading ? (
              <KategoriHorizontalPlaceholder />
            ) : (
              <KategoriHorizontal
                kategoriList={{ data: kategoriWithAll }}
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
            <View className="items-center justify-center flex-1">
              <View className="items-center justify-center flex-1">
                <ActivityIndicator size="large" color="#3b82f6" />
                <Text className="mt-2 text-gray-600">Loading...</Text>
              </View>
            </View>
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
                  key={listKey} // Key yang berubah untuk memicu render ulang saat numColumns berubah
                  data={filteredItems}

                  renderItem={renderItem}
                  keyExtractor={(item) => item.mtrl_code}
                  onEndReached={handleLoadMore}
                  onEndReachedThreshold={0.5}
                  ListFooterComponent={renderFooter}
                  numColumns={isTablet() ? 2 : 1}
                  columnWrapperStyle={isTablet() ? { justifyContent: 'space-between' } : null}
                  contentContainerStyle={{
                    paddingHorizontal: 4,
                    paddingBottom: 200,
                  }}
                  showsVerticalScrollIndicator={true}
                  refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                  }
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
        <View className="justify-end flex-1 bg-black/50">
          <Pressable className="absolute inset-0" onPress={closeModal} />

          <Animated.View
            className="bg-white rounded-t-3xl max-h-[85%]"
            style={{
              transform: [{ translateY: slideAnim }],
              opacity: fadeAnim,
            }}
          >
            {/* Header */}
            <View className="flex-row items-center justify-between p-6 border-b border-gray-100">
              <Text className="text-xl font-bold text-gray-900">Tambah ke Keranjang</Text>
              <TouchableOpacity
                onPress={closeModal}
                className="p-2 -mr-2"
              >
                <Ionicons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <ScrollView className="p-6" showsVerticalScrollIndicator={false}>
              {/* Product Info */}
              <View className="flex-row items-start mb-6">
                <View className="items-center justify-center w-16 h-16 mr-4 bg-blue-50 rounded-xl">
                  <Ionicons name="cube-outline" size={28} color="#2563EB" />
                </View>

                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-900" numberOfLines={2}>
                    {selectedItem.mtrl_name}
                  </Text>
                  <Text className="mt-1 text-sm text-gray-500">{selectedItem.mtrl_code}</Text>
                  <Text className="mt-2 text-base font-medium text-blue-600">
                    {formatCurrency(selectedItem.harga_jual)}/{selectedItem.satuan}
                  </Text>
                </View>
              </View>

              {/* Category */}
              <View className="flex-row items-center p-3 mb-6 rounded-lg bg-gray-50">
                <Ionicons name="pricetag-outline" size={18} color="#6B7280" />
                <Text className="ml-2 text-gray-700">Kategori: {selectedItem.mtrl_category}</Text>
              </View>

              {/* Quantity Input */}
              <View className="mb-6">
                <Text className="mb-3 text-sm font-medium text-gray-700">Jumlah ({selectedItem.satuan})</Text>
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center border border-gray-300 rounded-lg">
                    <TouchableOpacity
                      className="px-4 py-3 bg-gray-100"
                      onPress={handleDecrement}
                      disabled={quantity <= 0}
                    >
                      <Ionicons
                        name="remove"
                        size={20}
                        color={quantity <= 0 ? "#9CA3AF" : "#374151"}
                      />
                    </TouchableOpacity>

                    <TextInput
                      className="w-16 px-3 py-3 text-lg font-semibold text-center text-gray-900"
                      value={quantity.toString()}
                      onChangeText={handleQuantityChange}
                      keyboardType="numeric"
                    />

                    <TouchableOpacity
                      className="px-4 py-3 bg-gray-100"
                      onPress={handleIncrement}
                    >
                      <Ionicons name="add" size={20} color="#374151" />
                    </TouchableOpacity>
                  </View>

                  <View className="items-end">
                    <Text className="text-sm text-gray-600">Stok: {selectedItem.stock || "100"}</Text>
                  </View>
                </View>
              </View>

              {/* Discount Input */}
              <View className="mb-6">
                <Text className="mb-3 text-sm font-medium text-gray-700">Diskon (%)</Text>
                <TextInput
                  className="w-full px-4 py-3 text-gray-900 border border-gray-300 rounded-lg"
                  value={discount.toString()}
                  onChangeText={handleDiscountChange}
                  keyboardType="numeric"
                  placeholder="0"
                />
              </View>

              {/* Subtotal */}
              <View className="flex-row items-center justify-between p-4 mb-6 rounded-lg bg-blue-50">
                <Text className="text-lg font-semibold text-gray-900">Sub Total</Text>
                <Text className="text-lg font-bold text-blue-600">
                  {formatCurrency(selectedItem.subTotal || 0)}
                </Text>
              </View>
            </ScrollView>

            {/* Add to Cart Button */}
            <View className="p-6 border-t border-gray-100">
              <TouchableOpacity
                onPress={handleAddToCart}
                className={`w-full py-4 rounded-xl justify-center items-center ${quantity > 0 ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                disabled={quantity <= 0}
              >
                <Text className="text-base font-semibold text-white">
                  Tambahkan ke Keranjang
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CatalogScreen;