import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Dimensions,
  Animated,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FlexRow from '../../components/fragments/FlexRow';

const perfumes = [
  { id: '1', name: 'Aqua di Gio', brand: 'Giorgio Armani', stock: 100, price: 2000, description: 'A fresh, aquatic fragrance inspired by the Mediterranean.' },
  { id: '4', name: 'Y Eau de Parfum', brand: 'Yves Saint Laurent', stock: 75, price: 2200, description: 'A modern fougère with sage and ginger notes.' },
  { id: '8', name: 'Le Male', brand: 'Jean Paul Gaultier', stock: 55, price: 1800, description: 'A sensual oriental vanilla fragrance for men.' },
];

const screenHeight = Dimensions.get('window').height;

const CardScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  const filteredPerfumes = perfumes.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleBottomSheet = () => {
    if (modalVisible) {
      Animated.timing(slideAnim, {
        toValue: screenHeight,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setModalVisible(false));
    } else {
      setModalVisible(true);
      Animated.timing(slideAnim, {
        toValue: screenHeight / 2,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View className="p-2 mb-2 bg-white rounded-lg">
      <View className="flex-row items-start">
        <View className="items-center justify-center w-12 h-12 mr-4 bg-purple-100 rounded-full">
          <Text className="text-xl">💎</Text>
        </View>

        <View className="flex-1">
          <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
          <Text className="text-sm text-gray-500">{item.brand}</Text>

          <View className="flex-row justify-between mt-3">
            <FlexRow>
              <Text className="px-2 py-1 text-xs font-medium text-center text-blue-800 bg-blue-100 rounded-full">
                Stok: {item.stock}ml
              </Text>
              <Text className="text-base font-bold text-orange-600 ms-2">
                Rp {item.price.toLocaleString()}/ml
              </Text>
            </FlexRow>
            <FlexRow className=''>
              <Text className="mx-4 text-xl font-bold ">
                👋
              </Text>
              <Text className="text-xl font-bold ">
                ⛔
              </Text>
            </FlexRow>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />

      <View className="flex-1 px-5">
        {filteredPerfumes.length > 0 ? (
          <FlatList
            data={filteredPerfumes}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
        ) : (
          <View className="items-center justify-center py-10">
            <Text className="text-gray-500">Tidak ada parfum ditemukan</Text>
          </View>
        )}
      </View>

      <View className='w-full h-[100px] absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200'>
        <View className='w-full px-5 py-3'>
          <FlexRow className='items-center justify-between'>
            <View className='flex flex-col items-start justify-start'>
              <Text className='text-xl font-black text-black'>Total Belanja</Text>
              <Text className='text-lg text-black'>Rp 260.00</Text>
            </View>

            <Pressable
              className='px-5 py-2 rounded-full bg-primary'
              onPress={toggleBottomSheet}
            >
              <Text className='text-white'>Selanjutnya</Text>
            </Pressable>
          </FlexRow>
        </View>
      </View>

      {/* Bottom Sheet */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="none"
        onRequestClose={toggleBottomSheet}
      >
        <TouchableWithoutFeedback onPress={toggleBottomSheet}>
          <View className="flex-1 bg-black/50" />
        </TouchableWithoutFeedback>

        <Animated.View
          className="absolute left-0 right-0 bg-white rounded-t-3xl"
          style={[
            {
              height: screenHeight / 2,
              transform: [{ translateY: slideAnim }],
              paddingBottom: 20,
            }
          ]}
        >
          <View className="items-center py-3">
            <View className="w-10 h-1 bg-gray-300 rounded-full" />
          </View>

          <View className="p-5">
            <FlexRow className='items-center justify-between'>
              <Text className="text-xl font-bold">Pembayaran</Text>
              <TouchableOpacity
                onPress={toggleBottomSheet}
                className="p-2 "
              >
                <View className="items-center justify-center w-8 h-8 rounded-full bg-rose-500">
                  <Text className="text-lg font-black text-white">×</Text>
                </View>
              </TouchableOpacity>
            </FlexRow>

            <View className="mt-4 space-y-4">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Subtotal</Text>
                <Text className="font-medium">Rp 260.00</Text>
              </View>

              <View className="flex-row justify-between">
                <Text className="text-gray-600">Biaya Admin</Text>
                <Text className="font-medium">Rp 2.000</Text>
              </View>

              <View className="h-px my-2 bg-gray-200" />

              <View className="flex-row justify-between">
                <Text className="text-lg font-bold">Total</Text>
                <Text className="text-lg font-bold text-primary">Rp 262.000</Text>
              </View>

              <Pressable className="p-3 mt-6 rounded-lg bg-primary">
                <Text className="font-medium text-center text-white">Bayar Sekarang</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </Modal>
    </SafeAreaView>
  );
};

export default CardScreen;