// app/customer/[id]/index.tsx
import React from 'react';

import { View, Text, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCustomerById } from '../../../hooks/useCustomers';

import { useCreateCustomer, useUpdateCustomer } from '../../../hooks/useCustomers';
import CustomerForm from '../../../components/fragments/CustomerForm';

const CustomerFormScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const isUpdate = id ? true : false;
    const { data, isLoading: isQueryLoading } = useCustomerById(id);
    const { mutate: create, isLoading: isCreating } = useCreateCustomer();
    const { mutate: update, isLoading: isUpdating } = useUpdateCustomer();

    const isLoading = isQueryLoading || isCreating || isUpdating;

    const customer = data?.response?.[0];

    const handleSubmit = (formData: any) => {

        if (isUpdate) {
            update(
                { id: Number(id), data: formData },
                {
                    onSuccess: () => {
                        router.back();
                    },
                    onError: (error) => {
                        Alert.alert('Error', error.message);
                    },
                }
            );
        } else {
            create(formData, {

                onSuccess: () => {
                    Alert.alert(
                        'Sukses',
                        'Data berhasil ditambahkan',
                        [
                            {
                                text: 'OK',
                                onPress: () => {
                                    router.back(); // Baru balik setelah user tekan OK
                                }
                            }
                        ],
                        { cancelable: false }
                    );
                },
                onError: (error) => {
                    Alert.alert('Error', error.message);
                },
            });
        }
    };

    if (isUpdate && isQueryLoading) {
        return (
            <SafeAreaView className="items-center justify-center flex-1">
                <ActivityIndicator size="large" />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 -mt-10 bg-gray-100">
            <View className="p-4 bg-white shadow-sm">
                <Text className="text-xl font-bold">
                    {isUpdate ? 'Update Customer' : 'Create New Customer'}
                </Text>
            </View>

            <CustomerForm
                onSubmit={handleSubmit}
                isLoading={isLoading}
                initialValues={customer}
            />
        </SafeAreaView>
    );
};

export default CustomerFormScreen;