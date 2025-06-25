import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Modal, Pressable } from 'react-native';
import { useCart } from '../../hooks/useCart';
import { Link } from 'expo-router';

type EditModalProps = {
  visible: boolean;
  item: any;
  onClose: () => void;
  onSave: (item: any) => void;
};

interface CartItem {
  mtrl_code: string;
  mtrl_name: string;
  mtrl_category: string;
  harga_jual: number;
  harga_modal: number;
  satuan: string;
  jumlah: number;
  diskon: number;
  subTotal: number;
  description?: string;
}
const EditModal = ({ visible, item, onClose, onSave }: EditModalProps) => {
  const [quantity, setQuantity] = useState(item.jumlah);
  const [discountPercent, setDiscountPercent] = useState(item.diskon);
  const [discountAmount, setDiscountAmount] = useState(
    Math.floor((item.harga_jual * item.jumlah * item.diskon) / 100)
  );

  useEffect(() => {
    setQuantity(item.jumlah);
    setDiscountPercent(item.diskon);
    setDiscountAmount(Math.floor((item.harga_jual * item.jumlah * item.diskon) / 100));
  }, [item]);

  const handleQuantityChange = (value: number) => {
    const newQty = Math.max(1, quantity + value);
    setQuantity(newQty);
    updateDiscountAmount(discountPercent, newQty);
  };

  const handlePercentChange = (value: string) => {
    const percent = Math.min(100, Math.max(0, parseInt(value) || 0));
    setDiscountPercent(percent);
    updateDiscountAmount(percent, quantity);
  };

  const handleAmountChange = (value: string) => {
    const amount = Math.min(
      item.harga_jual * quantity,
      Math.max(0, parseInt(value) || 0)
    );
    setDiscountAmount(amount);
    const percent = Math.floor((amount / (item.harga_jual * quantity)) * 100);
    setDiscountPercent(percent);
  };

  const updateDiscountAmount = (percent: number, qty: number) => {
    const amount = Math.floor((item.harga_jual * qty * percent) / 100);
    setDiscountAmount(amount);
  };

  const calculateSubtotal = () => {
    return item.harga_jual * quantity - discountAmount;
  };

  const handleSave = () => {
    onSave({
      ...item,
      jumlah: quantity,
      diskon: discountPercent,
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
      <View className="justify-end flex-1 bg-black/30">
        <Pressable className="flex-1" onPress={onClose} />

        <View className="p-6 bg-white rounded-t-3xl">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-xl font-bold">{item.mtrl_name}</Text>
            <Pressable onPress={onClose}>
              <Text className="text-2xl">×</Text>
            </Pressable>
          </View>

          <View className="mb-6">
            <Text className="mb-1 text-gray-500">Harga Satuan</Text>
            <Text className="text-sm font-semibold">
              Rp {item.harga_jual.toLocaleString('id-ID')} / {item.satuan}
            </Text>
          </View>

          <View className="mb-6">
            <Text className="mb-2 text-sm font-medium">Jumlah ({item.satuan})</Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                className="items-center justify-center w-10 h-10 bg-gray-200 rounded-l-lg"
                onPress={() => handleQuantityChange(-1)}
              >
                <Text className="text-xl">-</Text>
              </TouchableOpacity>
              <TextInput
                className="flex-1 h-10 text-lg text-center border-t border-b border-gray-300"
                value={quantity.toString()}
                onChangeText={(text) => {
                  const num = parseInt(text) || 1;
                  setQuantity(Math.max(1, num));
                }}
                keyboardType="numeric"
              />
              <TouchableOpacity
                className="items-center justify-center w-10 h-10 bg-gray-200 rounded-r-lg"
                onPress={() => handleQuantityChange(1)}
              >
                <Text className="text-xl">+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View className="mb-6">
            <Text className="mb-2 font-medium">Diskon</Text>
            <View className="flex-row mb-3">
              <View className="flex-1 mr-2">
                <Text className="mb-1 text-gray-500">Persentase</Text>
                <View className="flex-row items-center">
                  <TextInput
                    className="flex-1 p-2 border border-gray-300 rounded-lg"
                    value={discountPercent.toString()}
                    onChangeText={handlePercentChange}
                    keyboardType="numeric"
                  />
                  <Text className="ml-2">%</Text>
                </View>
              </View>
              <View className="flex-1 ml-2">
                <Text className="mb-1 text-gray-500">Nominal</Text>
                <View className="flex-row items-center">
                  <Text className="mr-1">Rp</Text>
                  <TextInput
                    className="flex-1 p-2 border border-gray-300 rounded-lg"
                    value={discountAmount.toString()}
                    onChangeText={handleAmountChange}
                    keyboardType="numeric"
                  />
                </View>
              </View>
            </View>
          </View>

          <View className="pt-4 mb-6 border-t border-gray-200">
            <View className="flex-row justify-between mb-2">
              <Text className="font-medium">Subtotal</Text>
              <Text className="font-semibold">
                Rp {calculateSubtotal().toLocaleString('id-ID')}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            className="py-3 rounded-lg bg-primary"
            onPress={handleSave}
          >
            <Text className="font-bold text-center text-white">Simpan Perubahan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const CartPage = () => {

  const { items, updateCartItem, removeFromCart, clearCart, getTotal } = useCart();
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
      subTotal: updatedItem.subTotal,
    });
  };

  if (!mounted) {
    return (
      <View className="items-center justify-center flex-1 bg-gray-100">
        <Text className="text-lg">Loading...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <View className="p-4">
        {items.length === 0 ? (
          <View className="items-center justify-center flex-1">
            <Text className="mb-4 text-lg">Keranjang Anda kosong</Text>
            <Link href="/catalog" asChild>
              <TouchableOpacity className="px-6 py-3 rounded-lg bg-primary">
                <Text className="font-bold text-white">Belanja Sekarang</Text>
              </TouchableOpacity>
            </Link>
          </View>
        ) : (
          <>
            <FlatList
              data={items}
              keyExtractor={(item) => item.mtrl_code}
              renderItem={({ item }) => (
                <View className="p-4 mb-3 bg-white rounded-lg shadow-sm">
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-lg font-bold">{item.mtrl_name}</Text>
                    <TouchableOpacity onPress={() => removeFromCart(item.mtrl_code)}>
                      <Text className="text-red-500">Hapus</Text>
                    </TouchableOpacity>
                  </View>

                  <Text className="mb-3 text-gray-700">
                    Rp {item.harga_jual.toLocaleString('id-ID')} / {item.satuan}
                  </Text>

                  <View className="flex-row items-center justify-between mb-2">
                    <Text className='text-sm'>Jumlah:</Text>
                    <Text className="text-sm ">{item.jumlah} {item.satuan}</Text>
                  </View>

                  <View className="flex-row items-center justify-between mb-2">
                    <Text className='text-sm'>Diskon:</Text>
                    <Text className="text-sm ">{item.diskon}%</Text>
                  </View>

                  <View className="flex-row items-center justify-between mb-3">
                    <Text className='text-sm'>Subtotal:</Text>
                    <Text className="text-sm ">
                      Rp {item.subTotal.toLocaleString('id-ID')}
                    </Text>
                  </View>

                  <TouchableOpacity
                    className="py-2 border rounded-lg border-primary"
                    onPress={() => openEditModal(item)}
                  >
                    <Text className="font-bold text-center text-primary">Edit</Text>
                  </TouchableOpacity>
                </View>
              )}
            />

            <View className="p-4 mt-3 bg-white rounded-lg shadow-sm">
              <View className="flex-row justify-between mb-4">
                <Text className="text-lg font-bold">Total</Text>
                <Text className="text-lg font-bold">
                  Rp {getTotal().toLocaleString('id-ID')}
                </Text>
              </View>

              <View className="flex-row justify-between">
                <TouchableOpacity
                  className="flex-1 px-4 py-2 mr-2 bg-red-500 rounded-lg"
                  onPress={clearCart}
                >
                  <Text className="font-bold text-center text-white">Bersihkan</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className="flex-1 px-4 py-2 ml-2 bg-green-500 rounded-lg"
                  onPress={() => console.log('Checkout')}
                >
                  <Text className="font-bold text-center text-white">Checkout</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>

      {selectedItem && (
        <EditModal
          visible={editModalVisible}
          item={selectedItem}
          onClose={() => setEditModalVisible(false)}
          onSave={handleSaveItem}
        />
      )}
    </View>
  );
};

export default CartPage;