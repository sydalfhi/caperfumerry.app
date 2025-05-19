import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useRef } from 'react';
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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const perfumes = [
  { id: '1', name: 'Aqua di Gio', brand: 'Giorgio Armani', stock: 100, price: 2000, description: 'A fresh, aquatic fragrance inspired by the Mediterranean.' },
  { id: '2', name: 'Bleu de Chanel', brand: 'Chanel', stock: 80, price: 2500, description: 'A timeless woody aromatic fragrance with citrus notes.' },
  { id: '3', name: 'Dior Sauvage', brand: 'Dior', stock: 90, price: 2300, description: 'A fresh, spicy fragrance with bergamot and ambroxan.' },
  { id: '4', name: 'Y Eau de Parfum', brand: 'Yves Saint Laurent', stock: 75, price: 2200, description: 'A modern fougère with sage and ginger notes.' },
  { id: '5', name: 'Terre d\'Hermès', brand: 'Hermès', stock: 60, price: 2100, description: 'An earthy, woody fragrance with mineral accents.' },
  { id: '6', name: 'Invictus', brand: 'Paco Rabanne', stock: 50, price: 2000, description: 'A powerful, energetic fragrance with marine notes.' },
  { id: '7', name: '1 Million', brand: 'Paco Rabanne', stock: 45, price: 1900, description: 'A bold, seductive fragrance with cinnamon and rose.' },
  { id: '8', name: 'Le Male', brand: 'Jean Paul Gaultier', stock: 55, price: 1800, description: 'A sensual oriental vanilla fragrance for men.' },
];

const screenHeight = Dimensions.get('window').height;

const CatalogScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(screenHeight)).current;

  const filteredPerfumes = perfumes.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openModal = (item) => {
    setSelectedItem(item);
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

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const renderItem = ({ item }) => (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity
        className="p-5 mb-4 bg-white shadow-sm rounded-xl"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 2,
        }}
        onPress={() => openModal(item)}
      >
        <View className="flex-row items-start">
          <View className="items-center justify-center w-12 h-12 mr-4 bg-purple-100 rounded-full">
            <Text className="text-xl">💎</Text>
          </View>

          <View className="flex-1">
            <Text className="text-lg font-bold text-gray-800">{item.name}</Text>
            <Text className="text-sm text-gray-500">{item.brand}</Text>

            <View className="flex-row justify-between mt-3">
              <View className="px-2 py-1 bg-blue-100 rounded-full">
                <Text className="text-xs font-medium text-blue-800">
                  Stok: {item.stock}ml
                </Text>
              </View>
              <Text className="text-base font-bold text-orange-600">
                Rp {item.price.toLocaleString()}/ml
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar style="dark" />

      <View className="p-5">
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Katalog Parfum</Text>
          <Text className="text-gray-500">Temukan aroma favorit Anda</Text>
        </View>

        <View className="flex-row items-center mb-5">
          <View className="flex-row items-center flex-1 px-4 py-3 bg-white rounded-lg shadow-sm">
            <Text className="mr-2 text-gray-500">🔍</Text>
            <TextInput
              className="flex-1 text-gray-800"
              placeholder="Cari parfum atau merek..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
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
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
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

            {selectedItem && (
              <>
                <View className="flex-row items-start mb-5">
                  <View className="items-center justify-center w-16 h-16 mr-4 bg-purple-100 rounded-xl">
                    <Text className="text-2xl">💎</Text>
                  </View>

                  <View className="flex-1">
                    <Text className="text-xl font-bold text-gray-900">{selectedItem.name}</Text>
                    <Text className="text-sm text-gray-500">{selectedItem.brand}</Text>
                  </View>
                </View>

                <View className="mb-6">
                  <Text className="mb-4 text-gray-700">{selectedItem.description}</Text>

                  <View className="flex-row justify-between mb-3">
                    <Text className="text-gray-500">Stok Tersedia</Text>
                    <Text className="font-medium text-gray-800">{selectedItem.stock} ml</Text>
                  </View>

                  <View className="flex-row justify-between mb-3">
                    <Text className="text-gray-500">Harga per ml</Text>
                    <Text className="font-bold text-orange-600">Rp {selectedItem.price.toLocaleString()}</Text>
                  </View>
                </View>


                <Link replace={false} href={'/cart'} className='block w-full py-3 bg-orange-500 rounded-md rounded-lg"'>
                  <Text className="font-bold text-center text-white ">Tambahkan ke Keranjang</Text>
                </Link>
              </>
            )}
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default CatalogScreen;