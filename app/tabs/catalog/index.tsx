import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import KategoriHorizontal from '../../../components/fragments/KategoriHorizontal';
import { useBarangKategori } from '../../../hooks/useBarangKategori';
import KategoriHorizontalPlaceholder from '../../../components/fragments/KategoriHorizontalPlaceholder';
import { barangItem } from '../../../types/batangType';
import { useBarangList } from '../../../hooks/useBarangList';
import { useCart } from '../../../hooks/useCart';
import { useShallow } from 'zustand/shallow';

const screenHeight = Dimensions.get('window').height;

interface SelectedItem extends barangItem {
  jumlah: number;
  diskon: number;
  subTotal: number;
  description: string;
}

const CatalogScreen = () => {
  const { data: kategoriList, isLoading: kategoriListLoading, isError: kategoriListError } = useBarangKategori();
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
  } = useBarangList();

  const barangList = data?.pages.flatMap(page => page.data) ?? [];

  const [selectedItem, setSelectedItem] = useState<SelectedItem>({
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

  const { items, addToCart } = useCart(
    useShallow((state) => ({ items: state.items, addToCart: state.addToCart })),
  );

  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;
  const [quantity, setQuantity] = useState(0);
  const [discount, setDiscount] = useState(0);

  const handleIncrement = () => {
    if (quantity < 1000) { // Assuming a reasonable max quantity
      setQuantity(quantity + 1);
      updateSubTotal(quantity + 1, discount);
    }
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
      updateSubTotal(quantity - 1, discount);
    }
  };

  const updateSubTotal = (qty: number, disc: number) => {
    const total = qty * selectedItem.harga_jual;
    const discountAmount = total * (disc / 100);
    const subTotal = total - discountAmount;

    setSelectedItem(prev => ({
      ...prev,
      jumlah: qty,
      diskon: disc,
      subTotal,
    }));
  };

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

  const openModal = (item: barangItem) => {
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
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: screenHeight,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const renderItem = ({ item }: { item: barangItem }) => (
    <Animated.View style={{ opacity: fadeAnim }}>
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
            <Text className="text-xl">🤙</Text>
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
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar style="dark" />

      {items.length > 0 && (
        <View className='absolute bottom-0 left-0 right-0 z-10 flex flex-row items-center justify-between w-full h-12 bg-primary'>
          <Text className='px-6 text-sm font-bold text-white'>{items.length} item di keranjang</Text>
          <Link href="/cart" className="flex items-center justify-center p-2 mx-6 bg-white rounded-full">
            <Text className="text-sm font-semibold text-primary">Lihat Keranjang</Text>
          </Link>
        </View>
      )}

      <View className="p-5">
        <View className="mb-6">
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

        {barangListError ? (
          <View className="p-4 mx-4 my-2 bg-yellow-100 border-l-4 border-yellow-500 rounded-md">
            <Text className="font-medium text-yellow-800">
              Terjadi kesalahan pada Koneksi Anda, silahkan coba lagi.
            </Text>
          </View>
        ) : barangListLoading ? (
          <Text>Loading...</Text>
        ) : (
          <FlatList
            data={barangList}
            renderItem={renderItem}
            keyExtractor={(item) => item.mtrl_code}
            showsVerticalScrollIndicator={false}
            onEndReached={() => {
              if (hasNextPage) {
                fetchNextPage();
              }
            }}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              isFetchingNextPage ? <Text className="py-4 text-center">Memuat lebih banyak...</Text> : null
            }
          />
        )}
      </View>

      {/* Enhanced Bottom Sheet Modal */}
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

              {/* Input Jumlah dengan tombol +/- */}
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

                {/* Input Diskon */}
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

                {/* Sub Total */}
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