import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Button, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useAuthStore } from '../../store/authStore'
import useCheckoutStore from '../../store/checkoutStore'
import { formatCurrency } from '../../utils/formatCurrency'
import { useRouter } from 'expo-router'
import { simplyFormatDate } from '../../utils/formatDate'
import { useTransaction } from '../../hooks/useTransaction'
import { useFreeItems } from '../../hooks/useFreeItems'
import { useCartStore } from '../../store/cartStore'
import { useFreeItemsStore } from '../../store/useFreeItemsStore'
import { Customer } from '../../types/customer'
import { useSearchCustomer } from '../../hooks/useSearchCustomer'
import { Ionicons } from '@expo/vector-icons';


const CheckoutScreen = () => {
    const { user } = useAuthStore()


    const router = useRouter()

    // costumer serach
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showResults, setShowResults] = useState(false);

    const { data: searchResults, isLoading: isSearching } = useSearchCustomer(searchQuery);


    const { mutate: createTransaction, isLoading } = useTransaction(user?.ware_code || '');

    const [clearAll, items, items_gratis] = useCheckoutStore(
        useShallow((state) => [
            state.clearAll,
            state.items,
            state.items_gratis
        ]),
    )
    const clearItems = useFreeItemsStore((state) => state.clearItems);
    const clearCart = useCartStore((state) => state.clearCart);


    // State untuk pembayaran
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'points' | 'referal'>('cash')
    const [cashAmount, setCashAmount] = useState('')

    const [change, setChange] = useState(0)
    const [isPaymentValid, setIsPaymentValid] = useState(false)

    // Fungsi untuk menghitung diskon
    const calculateDiscount = (item: any) => {
        if (item.discount_type_detail === '%') {
            return (item.harga_jual_detail * item.outgoing_qty_detail) * (item.discount_detail / 100)
        }
        return item.discount_detail
    }

    // Hitung total belanja
    const calculateTotal = () => {
        return items.reduce((total, item) => {
            const itemTotal = item?.harga_jual_detail ? item?.harga_jual_detail * item.outgoing_qty_detail : 0;
            const discount = calculateDiscount(item)
            return total + (itemTotal - discount)
        }, 0)
    }

    const totalAmount = calculateTotal()
    const [pointsAmount, setPointsAmount] = useState(
        totalAmount ? (totalAmount / 1000).toString() : '0'
    );

    // Hitung kembalian ketika cashAmount atau totalAmount berubah
    useEffect(() => {
        if (paymentMethod === 'cash' && cashAmount) {
            const cash = parseFloat(cashAmount) || 0
            const calculatedChange = cash - totalAmount
            setChange(calculatedChange > 0 ? calculatedChange : 0)
            setIsPaymentValid(cash >= totalAmount)
        } else {
            setChange(0)
            setIsPaymentValid(paymentMethod === 'points' || paymentMethod === 'referal')
        }
    }, [cashAmount, totalAmount, paymentMethod])

    // Handle pembayaran

    const confirmPayment = () => {
        Alert.alert(
            'Konfirmasi Pembayaran',
            `Apakah Anda yakin ingin melakukan pembayaran sebesar ${formatCurrency(totalAmount)}?`,
            [
                {
                    text: 'Batal',
                    style: 'cancel',
                },
                {
                    text: 'Bayar',
                    onPress: () => handlePayment(),
                    style: 'default'
                }
            ]
        );
    };




    const handlePayment = async () => {

        if (selectedCustomer === null) {
            Alert.alert('Error', 'Pilih pelanggan terlebih dahulu')
            return

        }


        if (paymentMethod === 'cash') {
            if (!cashAmount || isNaN(parseFloat(cashAmount))) {
                Alert.alert('Error', 'Masukkan jumlah uang yang valid')
                return
            }

            if (parseFloat(cashAmount) < totalAmount) {
                const shortage = totalAmount - parseFloat(cashAmount)
                Alert.alert(
                    'Uang Kurang',
                    `Uang tunai kurang ${formatCurrency(shortage)}`
                )
                return
            }
        }


        if (paymentMethod === 'points' || paymentMethod === 'referal') {
            if (parseInt(selectedCustomer?.total_point) < parseInt(pointsAmount)) {
                const shortage = parseInt(pointsAmount) - parseInt(selectedCustomer?.total_point)
                Alert.alert(
                    'Poin Kurang',
                    `Poin kurang ${shortage}`
                )
                return
            }
        }


        // Format data sesuai kebutuhan API
        const requestData = {
            outgoing_date: simplyFormatDate(new Date()),
            outgoing_type: paymentMethod === 'cash' ? '01' : paymentMethod === 'points' ? '02' : paymentMethod === 'referal' ? '03' : '01',// default fallback
            outgoing_to: selectedCustomer?.cust_id || 0,
            trans_payment: paymentMethod === 'cash'
                ? totalAmount
                : parseInt(pointsAmount),
            trans_payment_type: paymentMethod, // optional: useful for backend

            user: user?.id || 0, // Asumsi id user tersedia
            items: items.map(item => ({
                mtrl_code_detail: item.mtrl_code_detail,
                outgoing_qty_detail: item.outgoing_qty_detail,
                discount_detail: item.discount_detail || "",
                discount_type_detail: item.discount_type_detail || "Rp"
            })),
            items_gratis: items_gratis.map(item => ({
                mtrl_code_bonus: item.mtrl_code_bonus,
                outgoing_qty_bonus: item.outgoing_qty_bonus
            }))
        }



        createTransaction(requestData, {
            onSuccess: (data) => {
                // Handle successful transaction
                if (data?.metadata?.code == 200) {
                    clearAll();
                    clearCart();
                    clearItems();

                    if (paymentMethod === 'cash') {

                        Alert.alert(
                            'Pembayaran Berhasil',
                            paymentMethod === 'cash'
                                ? `Terima kasih! Kembalian: ${formatCurrency(change)}`
                                : 'Pembayaran dengan poin berhasil'
                        )
                    } else if (paymentMethod === 'points' || paymentMethod === 'referal') {
                        Alert.alert(
                            'Pembayaran Berhasil',
                            'Pembayaran dengan poin berhasil'
                        )
                    }
                    router.replace('/checkout/receipts/' + data?.id_transaksi);

                } else {
                    alert('Transaction error: ' + data?.metadata?.message);
                }
            },
            onError: (error) => {
                alert('Transaction error: ' + error.message);
            }
        });
    }

    // if (paymentMethod === 'referal') {
    //     const referalNeeded = totalAmount
    //     // const referalAvailable = (user?.referal_points || 0) * 1000
    //     const referalAvailable = (10 || 0) * 1000

    //     if (referalAvailable < referalNeeded) {
    //         Alert.alert(
    //             'Referal Tidak Cukup',
    //             `Jumlah referal tidak mencukupi untuk membayar transaksi ini.`
    //         )
    //         return
    //     }
    // }


    return (
        <ScrollView className="flex-1 p-4 bg-gray-50"
            contentContainerStyle={{ paddingBottom: 100 }}
        >
            <View className="p-4 mb-4 bg-white rounded-lg shadow-sm">


                {/* Ringkasan Belanja */}
                <View className="p-4 mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
                    <View className="flex-row items-center mb-4">
                        <Ionicons name="cart" size={20} color="#3B82F6" />
                        <Text className="ml-2 text-lg font-semibold text-gray-900">Ringkasan Belanja</Text>
                    </View>

                    {items.map((item, index) => {
                        const itemTotal = item?.harga_jual_detail ? item?.harga_jual_detail * item.outgoing_qty_detail : 0;
                        const discount = calculateDiscount(item)
                        const finalPrice = itemTotal - discount

                        return (
                            <View key={index} className="p-3 mb-3 rounded-lg bg-gray-50">
                                <View className="flex-row justify-between mb-2">
                                    <Text className="font-medium text-gray-800">{item?.mtrl_name_detail}</Text>
                                    <Text className="font-semibold text-blue-600">
                                        {formatCurrency(finalPrice)}
                                    </Text>
                                </View>
                                <View className="flex-row justify-between">
                                    <Text className="text-sm text-gray-600">
                                        {item.outgoing_qty_detail} x {formatCurrency(item.harga_jual_detail || 0)}
                                    </Text>
                                    {item.discount_detail > 0 && (
                                        <View className="px-2 py-1 bg-green-100 rounded-full">
                                            <Text className="text-xs text-green-700">
                                                Diskon: {item.discount_type_detail === '%'
                                                    ? `${item.discount_detail}%`
                                                    : formatCurrency(item.discount_detail)}
                                            </Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        )
                    })}

                    {/* Items Gratis */}
                    {items_gratis.length > 0 && (
                        <View className="p-4 mt-4 border border-blue-200 rounded-lg bg-blue-50">
                            <View className="flex-row items-center mb-3">
                                <Ionicons name="gift" size={18} color="#2563EB" />
                                <Text className="ml-2 font-semibold text-blue-800">Items Gratis</Text>
                            </View>
                            {items_gratis.map((item, index) => (
                                <View key={`free-${index}`} className="flex-row items-center justify-between py-2">
                                    <Text className="text-blue-700">{item.mtrl_name_bonus || item.mtrl_code_bonus}</Text>
                                    <View className="px-3 py-1 bg-blue-600 rounded-full">
                                        <Text className="text-xs font-medium text-white">{item.outgoing_qty_bonus} pcs</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    <View className="pt-4 mt-4 border-t border-gray-200">
                        <View className="flex-row items-center justify-between">
                            <Text className="text-lg font-semibold text-gray-900">Total</Text>
                            <Text className="text-xl font-bold text-blue-600">
                                {formatCurrency(totalAmount)}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Search Customer Section */}
                <View className="p-4 mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
                    <View className="flex-row items-center mb-4">
                        <Ionicons name="person" size={20} color="#3B82F6" />
                        <Text className="ml-2 text-lg font-semibold text-gray-900">Customer</Text>
                    </View>

                    {selectedCustomer ? (
                        <View className="p-4 border border-blue-200 rounded-lg bg-blue-50">
                            <View className="flex-row items-start justify-between">
                                <View className="flex-1">
                                    <Text className="font-bold text-blue-900">{selectedCustomer.nama_customer}</Text>
                                    <Text className="text-blue-700">Total Poin Dimiliki : {Number(selectedCustomer.total_point).toFixed(2)}</Text>
                                    <Text className="text-blue-700">{selectedCustomer.phone}</Text>
                                    <Text className="text-sm text-blue-600">{selectedCustomer.city}</Text>
                                </View>
                                <TouchableOpacity
                                    onPress={() => {
                                        setSelectedCustomer(null);
                                        setSearchQuery('');
                                    }}
                                    className="p-2"
                                >
                                    <Ionicons name="close-circle" size={20} color="#EF4444" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : (
                        <>
                            <View className="relative mb-3">
                                <Ionicons name="search" size={20} color="#9CA3AF" style={{ position: 'absolute', left: 15, top: 15, zIndex: 10 }} />
                                <TextInput
                                    className="py-3 pl-12 pr-4 text-gray-800 border border-gray-200 rounded-lg bg-gray-50"
                                    placeholder="Cari customer (min 3 karakter)..."
                                    placeholderTextColor="#9CA3AF"
                                    value={searchQuery}
                                    onChangeText={(text) => {
                                        setSearchQuery(text);
                                        setShowResults(text.length >= 3);
                                    }}
                                />
                            </View>

                            {showResults && (
                                <View className="bg-white border border-gray-200 rounded-lg shadow-sm max-h-60">
                                    {isSearching ? (
                                        <View className="items-center p-4">
                                            <ActivityIndicator size="small" color="#3B82F6" />
                                            <Text className="mt-2 text-gray-500">Mencari customer...</Text>
                                        </View>
                                    ) : searchResults?.length ? (
                                        <ScrollView nestedScrollEnabled={true} style={{ maxHeight: 200 }}>
                                            {searchResults.map((customer) => (
                                                <TouchableOpacity
                                                    key={customer.cust_id}
                                                    className="p-4 border-b border-gray-100 active:bg-blue-50"
                                                    onPress={() => {
                                                        setSelectedCustomer(customer);
                                                        setShowResults(false);
                                                        setSearchQuery(customer.nama_customer);
                                                    }}
                                                >
                                                    <Text className="font-medium text-gray-900">{customer.nama_customer}</Text>
                                                    <Text className="text-gray-900 ">Total poin dimiliki :{Number(customer.total_point).toFixed(2)}</Text>
                                                    <Text className="text-sm text-gray-600">{customer.phone}</Text>
                                                    <Text className="text-xs text-gray-500">{customer.city}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </ScrollView>
                                    ) : (
                                        <View className="items-center p-4">
                                            <Ionicons name="alert-circle" size={24} color="#9CA3AF" />
                                            <Text className="mt-2 text-gray-500">
                                                {searchQuery.length >= 3 ? "Tidak ditemukan customer" : "Ketik minimal 3 karakter"}
                                            </Text>
                                        </View>
                                    )}
                                </View>
                            )}
                        </>
                    )}
                </View>


                <Text className="mb-3 text-lg font-semibold">Metode Pembayaran</Text>

                <View className="flex-row mb-4 space-x-3">
                    <TouchableOpacity
                        className={`flex-1 py-2 px-4 rounded-md border ${paymentMethod === 'cash' ? 'bg-blue-100 border-blue-500' : 'border-gray-300'}`}
                        onPress={() => setPaymentMethod('cash')}
                    >
                        <Text className={`text-center ${paymentMethod === 'cash' ? 'font-bold text-blue-700' : 'text-gray-700'}`}>
                            Tunai
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className={`flex-1 py-2 px-4 rounded-md border ${paymentMethod === 'points' ? 'bg-green-100 border-green-500' : 'border-gray-300'}`}
                        onPress={() => setPaymentMethod('points')}
                    >
                        <Text className={`text-center ${paymentMethod === 'points' ? 'font-bold text-green-700' : 'text-gray-700'}`}>
                            Poin
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className={`flex-1 py-2 px-4 rounded-md border ${paymentMethod === 'referal' ? 'bg-purple-100 border-purple-500' : 'border-gray-300'}`}
                        onPress={() => setPaymentMethod('referal')}
                    >
                        <Text className={`text-center ${paymentMethod === 'referal' ? 'font-bold text-purple-700' : 'text-gray-700'}`}>
                            Referal
                        </Text>
                    </TouchableOpacity>

                </View>

                {/* Form Pembayaran Tunai */}
                {paymentMethod === 'cash' && (
                    <View className="p-4 mb-4 bg-white rounded-lg shadow-sm">
                        <Text className="mb-3 text-lg font-semibold">Pembayaran Tunai</Text>

                        <View className="mb-4">
                            <Text className="mb-1 text-gray-700">Total Pembayaran</Text>
                            <Text className="text-xl font-bold">
                                {formatCurrency(totalAmount)}
                            </Text>
                        </View>

                        <View className="mb-4">
                            <Text className="mb-1 text-gray-700">Jumlah Uang Diterima</Text>
                            <TextInput
                                className="p-3 mb-2 text-lg border border-gray-300 rounded-md"
                                placeholder="Masukkan jumlah uang"
                                keyboardType="numeric"
                                value={cashAmount}
                                onChangeText={(text) => setCashAmount(text.replace(/[^0-9]/g, ''))}
                            />
                        </View>

                        <View className="p-3 rounded-lg bg-blue-50">
                            <View className="flex-row justify-between mb-2">
                                <Text className="font-medium">Kembalian:</Text>
                                <Text className="font-bold">
                                    {formatCurrency(change)}
                                </Text>
                            </View>

                            {change < 0 && (
                                <Text className="text-sm text-red-500">
                                    Kekurangan: {formatCurrency(Math.abs(change))}
                                </Text>
                            )}
                        </View>
                    </View>
                )}

                {/* Form Pembayaran Poin */}
                {paymentMethod === 'points' && (
                    <View>
                        <Text className="mb-1 text-gray-700">Jumlah Poin</Text>
                        <TextInput
                            className="p-2 mb-2 border border-gray-300 rounded-md"
                            placeholder="Masukkan jumlah poin"
                            keyboardType="numeric"
                            value={pointsAmount}
                            onChangeText={setPointsAmount}
                        />

                        <View className="mt-2">
                            <Text className="text-sm text-gray-600">
                                Poin tersedia: {user?.points || 0} poin
                            </Text>
                            <Text className="text-sm text-gray-600">
                                1 poin = Rp1.000
                            </Text>
                        </View>
                    </View>
                )}
                {/* Form Pembayaran Referal */}
                {paymentMethod === 'referal' && (
                    <View>
                        <Text className="mb-1 text-gray-700">Jumlah Referal</Text>
                        <TextInput
                            className="p-2 mb-2 border border-gray-300 rounded-md"
                            placeholder="Masukkan jumlah referal"
                            keyboardType="numeric"
                            value={pointsAmount}
                            onChangeText={setPointsAmount}
                        />

                        <View className="mt-2">
                            <Text className="text-sm text-gray-600">
                                Referal tersedia: {user?.referal_points || 0} poin
                            </Text>
                            <Text className="text-sm text-gray-600">
                                1 referal = Rp1.000
                            </Text>
                        </View>
                    </View>
                )}

            </View>

            {/* Tombol Bayar */}
            <View className="flex-row mt-6 ">
                {/* Tombol Clear */}
                <TouchableOpacity
                    className="flex-row items-center w-[20%] justify-center py-3 mr-2 bg-gray-100 border border-gray-300 rounded-xl"
                    onPress={clearAll}
                    disabled={isLoading}
                >
                    <Ionicons name="trash-outline" size={18} color="#6B7280" />
                    <Text className="ml-2 font-medium text-gray-700">Clear</Text>
                </TouchableOpacity>

                {/* Tombol Bayar Sekarang - LEBIH BESAR */}
                <TouchableOpacity
                    className="flex-row items-center justify-center w-[80%] py-4 bg-blue-600 shadow-lg rounded-xl"
                    onPress={confirmPayment}
                    disabled={isLoading || !isPaymentValid}
                    style={{ opacity: isLoading || !isPaymentValid ? 0.6 : 1 }}
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color="white" />
                    ) : (
                        <>
                            <Ionicons name="checkmark-circle" size={22} color="white" />
                            <Text className="ml-2 text-base font-bold text-white">Bayar Sekarang</Text>
                        </>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
};

export default CheckoutScreen;