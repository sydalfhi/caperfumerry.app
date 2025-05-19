
import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FlexRow from '../../components/fragments/FlexRow';
import FlexCol from '../../components/fragments/FlexCol';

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
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  const filteredPerfumes = perfumes.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );


  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const renderItem = ({ item }) => (

    <View
      className="p-5 mb-4 bg-white shadow-sm rounded-xl"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
      }}
    >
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

      <View className="p-5">
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Keranjang</Text>
          <Text className="text-gray-500">Keranjang Parfum favorit Anda</Text>
        </View>



        {filteredPerfumes.length > 0 ? (
          <FlatList
            data={filteredPerfumes}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View className="items-center justify-center py-10">
            <Text className="text-gray-500">Tidak ada parfum ditemukan</Text>
          </View>
        )}
      </View>


      <View className='w-full h-[100px]   absolute bottom-0 left-0 right-0'>
        <View className='w-full px-5 py-3 '>
          <FlexRow className='items-center justify-between'>
            <View className='flex flex-col items-start justify-start '>
              <Text className='text-xl font-black text-black'>Total Belanja</Text>
              <Text className='text-lg text-black'>Rp 260.00</Text>
            </View>

            <Pressable className='px-5 py-2 rounded-full bg-primary'>
              <Text className='text-white'>Selanjutnya</Text>
            </Pressable>
          </FlexRow>
        </View>
      </View>


    </SafeAreaView>
  );
};

export default CardScreen;