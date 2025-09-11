import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Modal, Pressable, ScrollView, ActivityIndicator, Alert } from 'react-native';
// import { ShoppingCart as ShoppingCartIcon, Trash2 as TrashIcon } from 'lucide-react-native';
import { Link, useRouter } from 'expo-router';
import { useCartStore } from '../../store/cartStore';
import { useShallow } from 'zustand/react/shallow';
import FreeItemsSelection from '../../components/fragments/FreeItemsSelection';
import { useAuthStore } from '../../store/authStore';
import { useFreeItemsStore } from '../../store/useFreeItemsStore';
import useCheckoutStore from '../../store/checkoutStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../../utils/formatCurrency';
type EditModalProps = {
  visible: boolean;
  item: any;
  onClose: () => void;
  onSave: (item: any) => void;
};

const EditModal = ({ visible, item, onClose, onSave }: EditModalProps) => {
  const [quantity, setQuantity] = useState(item.jumlah);
  const [discountValue, setDiscountValue] = useState(item.diskon);
  const [discountType, setDiscountType] = useState<'percent' | 'amount'>(
    item.diskon_type === 'Rp' ? 'amount' : 'percent'
  );

  useEffect(() => {
    setQuantity(item.jumlah);
    setDiscountValue(item.diskon);
    setDiscountType(item.diskon_type === 'Rp' ? 'amount' : 'percent');
  }, [item]);

  const handleQuantityChange = (value: number) => {
    const newQty = Math.max(1, quantity + value);
    setQuantity(newQty);
  };

  const handleDiscountChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setDiscountValue(numValue);
  };

  const toggleDiscountType = () => {
    setDiscountType(prev => {
      const newType = prev === 'percent' ? 'amount' : 'percent';
      // Reset discount value when switching types
      setDiscountValue(0);
      return newType;
    });
  };

  const calculateDiscountAmount = () => {
    if (discountType === 'percent') {
      return (item.harga_jual * quantity * discountValue) / 100;
    }
    // For nominal discount, just use the entered value directly
    return Math.min(item.harga_jual * quantity, discountValue);
  };

  const calculateSubtotal = () => {
    const discount = calculateDiscountAmount();
    const subtotal = (item.harga_jual * quantity) - discount;
    return Math.max(0, subtotal); // Ensure subtotal doesn't go negative
  };

  const handleSave = () => {
    onSave({
      ...item,
      jumlah: quantity,
      diskon: discountValue,
      diskon_type: discountType === 'percent' ? '%' : 'Rp',
      subTotal: calculateSubtotal(),
    });
    onClose();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="justify-end flex-1 bg-black/50">
        <Pressable className="flex-1" onPress={onClose} />

        <View className="bg-white rounded-t-3xl p-6 max-h-[85%]">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-xl font-bold text-gray-900">{item.mtrl_name}</Text>
            <TouchableOpacity onPress={onClose} className="p-2">
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Price Info */}
            <View className="p-4 mb-6 rounded-lg bg-blue-50">
              <Text className="mb-1 text-sm text-gray-600">Harga Satuan</Text>
              <Text className="text-lg font-semibold text-blue-600">
                {formatCurrency(item.harga_jual)}/{item.satuan}
              </Text>
            </View>

            {/* Quantity Input */}
            <View className="mb-6">
              <Text className="mb-3 text-sm font-medium text-gray-700">Jumlah ({item.satuan})</Text>
              <View className="flex-row items-center border border-gray-300 rounded-lg">
                <TouchableOpacity
                  className="px-4 py-3 bg-gray-100"
                  onPress={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Ionicons
                    name="remove"
                    size={20}
                    color={quantity <= 1 ? "#9CA3AF" : "#374151"}
                  />
                </TouchableOpacity>

                <TextInput
                  className="flex-1 px-4 py-3 text-lg font-semibold text-center text-gray-900"
                  value={quantity.toString()}
                  onChangeText={(text) => {
                    const num = parseInt(text) || 1;
                    setQuantity(Math.max(1, num));
                  }}
                  keyboardType="numeric"
                />

                <TouchableOpacity
                  className="px-4 py-3 bg-gray-100"
                  onPress={() => handleQuantityChange(1)}
                >
                  <Ionicons name="add" size={20} color="#374151" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Discount Input */}
            <View className="mb-6">
              <Text className="mb-3 text-sm font-medium text-gray-700">Diskon</Text>
              <View className="flex-row items-center mb-3">
                <TouchableOpacity
                  onPress={toggleDiscountType}
                  className="flex-row items-center px-4 py-3 bg-gray-100 border-r border-gray-300 rounded-l-lg"
                >
                  <Text className="font-medium">
                    {discountType === 'percent' ? '%' : 'Rp'}
                  </Text>
                </TouchableOpacity>
                <TextInput
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg"
                  value={discountValue.toString()}
                  onChangeText={handleDiscountChange}
                  keyboardType="numeric"
                  placeholder={discountType === 'percent' ? '0' : '0'}
                />
              </View>

              <View className="p-3 rounded-lg bg-gray-50">
                <View className="flex-row justify-between mb-1">
                  <Text className="text-xs text-gray-600">Total Harga:</Text>
                  <Text className="text-xs font-medium text-gray-700">
                    {formatCurrency(item.harga_jual * quantity)}
                  </Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-xs text-gray-600">Potongan:</Text>
                  <Text className="text-xs font-medium text-green-600">
                    {discountType === 'percent'
                      ? `${discountValue}% = ${formatCurrency(calculateDiscountAmount())}`
                      : formatCurrency(discountValue)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Subtotal */}
            <View className="p-4 mb-6 rounded-lg bg-blue-50">
              <View className="flex-row items-center justify-between">
                <Text className="text-base font-semibold text-gray-900">Subtotal</Text>
                <Text className="text-xl font-bold text-blue-600">
                  {formatCurrency(calculateSubtotal())}
                </Text>
              </View>
            </View>
          </ScrollView>

          {/* Save Button */}
          <TouchableOpacity
            className="py-4 bg-blue-600 shadow-sm rounded-xl"
            onPress={handleSave}
          >
            <Text className="text-base font-semibold text-center text-white">
              Simpan Perubahan
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const CartPage = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const [setCheckoutData, clearAll] = useCheckoutStore(
    useShallow((state) => [state.setCheckoutData, state.clearAll]),
  )
  const { items, updateCartItem, removeFromCart, clearCart, getTotal } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      updateCartItem: state.updateCartItem,
      removeFromCart: state.removeFromCart,
      clearCart: state.clearCart,
      getTotal: state.getTotal
    }))
  );

  const { selectedItems: freeItemsSelected } = useFreeItemsStore();


  const [mounted, setMounted] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openEditModal = (item: any) => {
    setSelectedItem(item);
    setEditModalVisible(true);
  };

  const handleSaveItem = (updatedItem: any) => {
    updateCartItem(updatedItem.mtrl_code, {
      jumlah: updatedItem.jumlah,
      diskon: updatedItem.diskon,
      diskon_type: updatedItem.diskon_type,
      subTotal: updatedItem.subTotal,
    });
  };




  const handleCheckout = async () => {
    // Clear previous checkout data
    clearAll();

    // Prepare data for checkout with correct mapping
    const checkoutData = {
      items: items.map(item => ({
        mtrl_code_detail: item.mtrl_code,
        mtrl_name_detail: item.mtrl_name,
        outgoing_qty_detail: item.jumlah,
        satuan_detail: item.satuan,
        harga_jual_detail: item.harga_jual,
        subTotal_detail: item.subTotal,
        discount_detail: item.diskon,
        discount_type_detail: item.diskon_type // 'percentage' atau 'amount'
      })),
      items_gratis: freeItemsSelected.map(item => ({
        mtrl_code_bonus: item.mtrl_code,
        outgoing_qty_bonus: item.quantity,
        mtrl_name_bonus: item.mtrl_name || '' // default empty string jika tidak ada
      }))
    };


    // Gunakan store untuk set data
    setCheckoutData(checkoutData);

    // Navigasi ke halaman checkout
    router.push('/checkout');
  };


  if (!mounted) {
    return (
      <View className="items-center justify-center flex-1">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="mt-2 text-gray-600">Loading...</Text>
      </View>
    );
  }

  return (

    <SafeAreaView className='flex-1 bg-gray-50'>
      <View className="flex-1">
        {items.length === 0 ? (
          <View className="items-center justify-center flex-1 p-8">
            <Ionicons name="cart-outline" size={64} color="#9CA3AF" />
            <Text className="mt-4 text-xl font-medium text-gray-500">Keranjang Anda kosong</Text>
            <Link href="/tabs/catalog" asChild className="w-full max-w-xs mt-6">
              <TouchableOpacity className="flex-row items-center justify-center px-6 py-4 bg-blue-600 rounded-xl">
                <Ionicons name="storefront-outline" size={20} color="white" />
                <Text className="ml-2 font-bold text-center text-white">Belanja Sekarang</Text>
              </TouchableOpacity>
            </Link>
          </View>
        ) : (
          <>
            <FlatList
              data={items}
              keyExtractor={(item) => item.mtrl_code}
              contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
              renderItem={({ item }) => (
                <View className="p-5 mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
                  <View className="flex-row items-start justify-between mb-3">
                    <Text className="flex-1 pr-2 text-base font-semibold text-gray-900">{item.mtrl_name}</Text>
                    <View className="flex-row items-center">
                      <TouchableOpacity
                        onPress={() => openEditModal(item)}
                        className="p-2 mr-1"
                      >
                        <Ionicons name="create-outline" size={18} color="#3B82F6" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          Alert.alert(
                            "🗑️ Hapus Item",
                            `Yakin ingin menghapus "${item.mtrl_name}" dari keranjang belanja?`,
                            [
                              {
                                text: "Batal",
                                style: "cancel",
                                onPress: () => console.log("Cancel pressed")
                              },
                              {
                                text: "Ya, Hapus",
                                style: "destructive",
                                onPress: () => removeFromCart(item.mtrl_code)
                              }
                            ],
                            {
                              cancelable: true,
                              onDismiss: () => console.log("Alert dismissed")
                            }
                          );
                        }}
                        className="p-2 rounded-lg bg-red-50"
                      >
                        <Ionicons name="trash-outline" size={18} color="#EF4444" />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View className="mb-4 space-y-3">
                    <View className="flex-row justify-between">
                      <Text className="text-gray-500">Harga</Text>
                      <Text className="font-medium text-gray-900">
                        {formatCurrency(item.harga_jual)}/{item.satuan}
                      </Text>
                    </View>

                    <View className="flex-row justify-between">
                      <Text className="text-gray-500">Jumlah</Text>
                      <Text className="font-medium text-gray-900">{item.jumlah} {item.satuan}</Text>
                    </View>

                    {item.diskon > 0 && (
                      <View className="flex-row justify-between">
                        <Text className="text-gray-500">Diskon</Text>
                        <Text className="font-medium text-green-600">
                          {item.diskon}%
                        </Text>
                      </View>
                    )}

                    <View className="flex-row justify-between pt-3 border-t border-gray-100">
                      <Text className="font-medium text-gray-700">Subtotal</Text>
                      <Text className="font-semibold text-blue-600">
                        {formatCurrency(item.subTotal)}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
              ListFooterComponent={() => (
                <>
                  <View className='w-full p-2 mb-4'>
                    <FreeItemsSelection />
                  </View>
                </>
              )}
            />

            {/* Fixed Footer */}
            <View className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-200">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center">
                  <Ionicons name="receipt-outline" size={20} color="#4B5563" />
                  <Text className="ml-2 text-lg font-bold text-gray-900">Total Belanja</Text>
                </View>
                <Text className="text-xl font-bold text-blue-600">
                  {formatCurrency(getTotal())}
                </Text>
              </View>

              <View className="flex-row space-x-3">
                <TouchableOpacity
                  className="flex-row items-center justify-center flex-1 px-4 py-3 bg-white border border-red-300 rounded-xl"
                  onPress={clearCart}
                >
                  <Ionicons name="trash-outline" size={16} color="#EF4444" />
                  <Text className="ml-2 font-semibold text-red-500">Bersihkan</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-row items-center justify-center py-4 bg-blue-600 rounded-xl flex-2"
                  style={{ flex: 2 }}
                  onPress={handleCheckout}
                >
                  <Ionicons name="arrow-forward" size={20} color="white" />
                  <Text className="ml-2 font-bold text-white">Lanjutkan Pembayaran</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        {selectedItem && (
          <EditModal
            visible={editModalVisible}
            item={selectedItem}
            onClose={() => setEditModalVisible(false)}
            onSave={handleSaveItem}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default CartPage;

