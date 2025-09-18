import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';
import { useFreeItems } from '../../hooks/useFreeItems';
import { FreeItemsType } from '../../types/FreeItemsType';
import { useFreeItemsStore } from '../../store/useFreeItemsStore';


const FreeItemsSelection = () => {
  const { data: freeItems, isLoading, isError } = useFreeItems();
  const {
    selectedItems,
    addItem,
    updateItem,
    removeItem
  } = useFreeItemsStore();

  const [currentEditItem, setCurrentEditItem] = useState<FreeItemsType | null>(null);
  const [currentQuantity, setCurrentQuantity] = useState(1);
  const [showItemModal, setShowItemModal] = useState(false);
  const [showQuantityModal, setShowQuantityModal] = useState(false);

  // Transform API data to our format
  const transformFreeItems = (items: any[]): FreeItemsType[] => {
    if (!items) return [];

    return items.map(item => {
      const sizeMatch = item.mtrl_name.match(/(\d+)\s*ml/i);
      const size = sizeMatch ? `${sizeMatch[1]}ml` : '';

      return {
        mtrl_code: item.mtrl_code,
        name: item.mtrl_name,
        size
      };
    });
  };

  const freeItemsData = transformFreeItems(freeItems || []);

  const handleItemSelect = (item: FreeItemsType) => {
    const existingItem = selectedItems.find(selected => selected.mtrl_code === item.mtrl_code);

    if (existingItem) {
      setCurrentEditItem(item);
      setCurrentQuantity(existingItem.quantity);
    } else {
      setCurrentEditItem(item);
      setCurrentQuantity(1);
    }

    setShowItemModal(false);
    setShowQuantityModal(true);
  };

  const handleQuantityConfirm = () => {
    if (!currentEditItem) return;

    if (currentQuantity <= 0) {
      removeItem(currentEditItem.mtrl_code);
    } else {
      const existingItem = selectedItems.find(item => item.mtrl_code === currentEditItem.mtrl_code);

      if (existingItem) {
        updateItem(currentEditItem.mtrl_code, currentQuantity);
      } else {
        addItem(currentEditItem, currentQuantity);
      }
    }

    setShowQuantityModal(false);
  };

  const handleQuantityChange = (newQuantity: number) => {
    setCurrentQuantity(Math.max(0, newQuantity));
  };

  if (isLoading) {
    return <Text>Loading item gratis...</Text>;
  }

  if (isError) {
    return <Text>Error loading item gratis</Text>;
  }

  return (
    <View className="p-4 bg-white rounded-lg shadow-sm">
      <Text className="mb-4 text-lg font-bold">Item Gratis</Text>

      {/* Selected items display */}
      {selectedItems.length > 0 ? (
        <View className="mb-4 border border-gray-200 divide-y divide-gray-200 rounded-lg">
          {selectedItems.map((item) => (
            <View key={item.mtrl_code} className="flex-row items-center justify-between p-3">
              <View>
                <Text className="font-medium">{item.name}</Text>
                {item.size && <Text className="text-gray-500">{item.size}</Text>}
                <Text className="text-gray-600">Quantity: {item.quantity}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  setCurrentEditItem(item);
                  setCurrentQuantity(item.quantity);
                  setShowQuantityModal(true);
                }}
                className="px-3 py-1 bg-blue-500 rounded-lg"
              >
                <Text className="text-sm text-white">Edit</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : (
        <Text className="mb-4 text-gray-500">No items selected</Text>
      )}

      {/* Add item button */}
      <TouchableOpacity
        onPress={() => setShowItemModal(true)}
        className="px-4 py-2 bg-blue-500 rounded-lg"
      >
        <Text className="text-center text-white">
          {selectedItems.length > 0 ? 'Add More Items' : 'Select Items'}
        </Text>
      </TouchableOpacity>

      {/* Item Selection Modal */}
      <Modal visible={showItemModal} animationType="slide" transparent>
        <View className="justify-center flex-1 p-4 bg-black bg-opacity-50">
          <View className="bg-white rounded-lg p-4 max-h-[80%]">
            <Text className="mb-4 text-xl font-bold">Select Item Gratis</Text>

            <FlatList
              data={freeItemsData}
              keyExtractor={(item) => item.mtrl_code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleItemSelect(item)}
                  className="p-3 border-b border-gray-100"
                >
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="font-medium">{item.name}</Text>
                      {item.size && <Text className="text-gray-500">{item.size}</Text>}
                    </View>
                    {selectedItems.some(selected => selected.mtrl_code === item.mtrl_code) && (
                      <View className="px-2 py-1 bg-green-100 rounded-full">
                        <Text className="text-xs text-green-800">Selected</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={() => setShowItemModal(false)}
              className="px-4 py-2 mt-4 bg-red-500 rounded-lg"
            >
              <Text className="text-center text-white">Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Quantity Selection Modal */}
      <Modal visible={showQuantityModal} animationType="slide" transparent>
        <View className="justify-center flex-1 p-4 bg-black bg-opacity-50">
          <View className="p-4 bg-white rounded-lg">
            {currentEditItem && (
              <>
                <Text className="mb-2 text-xl font-bold">{currentEditItem.name}</Text>
                {currentEditItem.size && <Text className="text-gray-600">{currentEditItem.size}</Text>}

                <View className="flex-row items-center justify-between mb-6">
                  <TouchableOpacity
                    onPress={() => handleQuantityChange(currentQuantity - 1)}
                    className="items-center justify-center w-10 h-10 bg-gray-200 rounded-full"
                    disabled={currentQuantity <= 0}
                  >
                    <Text className="text-xl">-</Text>
                  </TouchableOpacity>

                  <Text className="text-2xl font-bold">{currentQuantity}</Text>

                  <TouchableOpacity
                    onPress={() => handleQuantityChange(currentQuantity + 1)}
                    className="items-center justify-center w-10 h-10 bg-gray-200 rounded-full"
                  >
                    <Text className="text-xl">+</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={handleQuantityConfirm}
                  className="py-3 bg-blue-500 rounded-lg"
                >
                  <Text className="font-medium text-center text-white">Confirm</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setShowQuantityModal(false);
                    setCurrentEditItem(null);
                  }}
                  className="py-3 mt-2 bg-gray-200 rounded-lg"
                >
                  <Text className="text-center text-gray-800">Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FreeItemsSelection;