import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Animated,
  TextInput
} from 'react-native'
import React, { useState, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

// Dummy transaction data
const transactions = [
  {
    id: '1',
    name: 'Parfum Lavender Blossom',
    date: '2025-05-18',
    time: '14:30',
    total: 'Rp 250.000',
    category: 'Aromatik',
    type: 'income',
  },
  {
    id: '2',
    name: 'Parfum Ocean Breeze',
    date: '2025-05-17',
    time: '11:00',
    total: 'Rp 300.000',
    category: 'Segar',
    type: 'income',
  },
  {
    id: '3',
    name: 'Parfum Sweet Vanilla',
    date: '2025-05-16',
    time: '15:45',
    total: 'Rp 280.000',
    category: 'Manis',
    type: 'income',
  },
  {
    id: '4',
    name: 'Parfum Oud Royal',
    date: '2025-05-15',
    time: '10:30',
    total: 'Rp 500.000',
    category: 'Kayu',
    type: 'income',
  },
  {
    id: '5',
    name: 'Parfum Citrus Burst',
    date: '2025-05-14',
    time: '09:20',
    total: 'Rp 220.000',
    category: 'Buah',
    type: 'income',
  },
]


// Color theme
const colors = {
  primary: '#FF5116',
  primaryLight: '#FFF1EC',
  secondary: '#FFAA00',
  accent: '#FFB2F0',
  black: '#1E1F20',
  white: '#FFFFFF',
  gray: '#F5F5F5',
  darkGray: '#888',
  lightGray: '#FAFAFA',
  success: '#4CAF50',
}

// Custom icon component
const TransactionIcon = ({ category, type }: { category: string, type: string }) => {
  const getIcon = () => {
    switch (category) {
      case 'Telekomunikasi': return '📱';
      case 'Hiburan': return '🎬';
      case 'Makanan': return '🍔';
      case 'Transportasi': return '🚕';
      case 'Pendapatan': return '💰';
      default: return '💸';
    }
  }

  return (
    <View
      className={`w-12 h-12 rounded-full items-center justify-center ${type === 'income' ? 'bg-green-100' : 'bg-orange-100'
        }`}
    >
      <Text className="text-xl">{getIcon()}</Text>
    </View>
  )
}

// Chevron icon component
const ChevronIcon = ({ expanded }: { expanded: boolean }) => {
  return (
    <View className="items-center justify-center w-5 h-5">
      <Text className="text-lg text-gray-500">
        {expanded ? '▲' : '▼'}
      </Text>
    </View>
  )
}

// Search icon component
const SearchIcon = () => {
  return (
    <View className="mr-2">
      <Text className="text-gray-500">🔍</Text>
    </View>
  )
}

// Filter icon component
const FilterIcon = () => {
  return (
    <View className="items-center justify-center">
      <Text className="text-orange-500">⚙️</Text>
    </View>
  )
}

const TransactionsScreen = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const fadeAnim = useRef(new Animated.Value(0)).current

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start()
  }, [fadeAnim])

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  const filteredTransactions = transactions.filter(transaction =>
    transaction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    transaction.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const renderItem = ({ item }: { item: any }) => {
    const isExpanded = expandedId === item.id

    return (
      <Animated.View
        className="mb-3 overflow-hidden bg-white rounded-xl"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 6,
          elevation: 2,
          transform: [{
            scale: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [0.95, 1],
            })
          }],
          opacity: fadeAnim
        }}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => toggleExpand(item.id)}
          className="flex-row items-center justify-between p-4"
        >
          <TransactionIcon category={item.category} type={item.type} />

          <View className="flex-1 mx-4">
            <Text className="text-base font-semibold text-black">
              {item.name}
            </Text>
            <Text className="text-sm text-gray-500">
              {item.date} • {item.category}
            </Text>
          </View>

          <View className="items-end">
            <Text
              className={`text-sm font-bold ${item.type === 'income' ? 'text-green-600' : 'text-black'
                }`}
            >
              {item.total}
            </Text>
            <ChevronIcon expanded={isExpanded} />
          </View>
        </TouchableOpacity>

        {isExpanded && (
          <View className="px-4 pb-4">
            <View className="h-px my-2 bg-gray-100" />
            <View className="flex-row justify-between mb-2">
              <Text className="text-sm text-gray-500">Waktu Penjualan</Text>
              <Text className="text-sm font-medium text-black">{item.time}</Text>
            </View>
            <View className="flex-row justify-between mb-2">
              <Text className="text-sm text-gray-500">Aroma</Text>
              <Text className="text-sm font-medium text-black">{item.category}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm text-gray-500">Tipe Transaksi</Text>
              <Text
                className="text-sm font-bold text-green-600"
              >
                Penjualan
              </Text>
            </View>
          </View>

        )}
      </Animated.View>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-5">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-black">Riwayat Transaksi</Text>
          <Text className="text-gray-500">Daftar transaksi terakhir Anda</Text>
        </View>

        {/* Search and Filter */}
        <View className="flex-row items-center mb-5">
          <View className="flex-row items-center flex-1 px-4 py-3 bg-white rounded-lg shadow-sm">
            <SearchIcon />
            <TextInput
              className="flex-1 text-black"
              placeholder="Cari transaksi..."
              placeholderTextColor={colors.darkGray}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            className="items-center justify-center p-3 ml-3 bg-white rounded-lg shadow-sm"
            activeOpacity={0.7}
          >
            <FilterIcon />
          </TouchableOpacity>
        </View>

        {/* Transaction List */}
        {filteredTransactions.length > 0 ? (
          <FlatList
            data={filteredTransactions}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View className="items-center justify-center py-10">
            <Text className="text-gray-500">Tidak ada transaksi ditemukan</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  )
}

export default TransactionsScreen