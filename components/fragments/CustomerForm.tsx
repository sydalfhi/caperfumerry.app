import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Customer } from '../../types/customer';
import BirthDatePicker from './DateInput';
import { useAuthStore } from '../../store/authStore';

// Validation schema
const CustomerSchema = Yup.object().shape({
    cust_name: Yup.string()
        .required('Full name is required')
        .min(3, 'Name must be at least 3 characters'),
    cust_nik: Yup.string()
        .required('NIK is required')
        .matches(/^\d{16}$/, 'NIK must be 16 digits'),
    ktp_address: Yup.string()
        .required('KTP address is required'),
    current_address: Yup.string()
        .required('Current address is required'),
    birth_date: Yup.string()
        .required('Birth date is required')
        .matches(/^\d{4}-\d{2}-\d{2}$/, 'Date format must be YYYY-MM-DD'),
    birth_place: Yup.string()
        .required('Birth place is required'),
    email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
    phone: Yup.string()
        .required('Phone number is required')
        .matches(/^[0-9]{10,13}$/, 'Phone number must be 10-13 digits'),
    sex: Yup.string()
        .required('Gender is required')
        .oneOf(['L', 'P'], 'Invalid gender selection'),
});

type CustomerFormProps = {
    onSubmit: (data: Customer) => void;
    isLoading: boolean;
    initialValues?: Partial<Customer>;
};

const CustomerForm = ({ onSubmit, isLoading, initialValues }: CustomerFormProps) => {

    const { user } = useAuthStore();

    const formik = useFormik({
        initialValues: {
            reff_code: '',
            create_by: parseInt(user?.id) || 0,
            cust_name: initialValues?.cust_name || '',
            cust_nik: initialValues?.cust_nik || '', // ← Simpan sebagai string
            ktp_address: initialValues?.ktp_address || '',
            current_address: initialValues?.current_address || '',
            birth_date: initialValues?.birth_date || '',
            birth_place: initialValues?.birth_place || '',
            email: initialValues?.email || '',
            phone: initialValues?.phone || '',
            sex: initialValues?.sex || 'L',
            city_code: '0',
            agen_code: '0',
        },

        validationSchema: CustomerSchema,
        onSubmit: (values) => {
            const submissionData = {
                ...values,
                agen_code: '0',
                city_code: '0',
                reff_code: '',
                create_by: parseInt(user?.id) || 0

            };

            // console.info(submissionData);
            onSubmit(submissionData);
        },
    });

    return (
        <ScrollView
            className="flex-1 bg-gray-100"
            contentContainerStyle={{ padding: 16, paddingBottom: 250 }}
            keyboardShouldPersistTaps="handled"
        >
            <View className="p-4 bg-white rounded-lg shadow-sm">
                {/* Full Name */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Nama Lengkap</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.cust_name && formik.touched.cust_name ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('cust_name')}
                        onBlur={formik.handleBlur('cust_name')}
                        value={formik.values.cust_name}
                        placeholder="Masukan Nama Lengkap"
                    />
                    {formik.errors.cust_name && formik.touched.cust_name && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.cust_name}</Text>
                    )}
                </View>

                {/* NIK */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">NIK</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.cust_nik && formik.touched.cust_nik ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('cust_nik')}
                        onBlur={formik.handleBlur('cust_nik')}
                        value={formik.values.cust_nik}
                        placeholder="Masukan NIK (16 digits)"
                        keyboardType="numeric"
                    />
                    {formik.errors.cust_nik && formik.touched.cust_nik && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.cust_nik}</Text>
                    )}
                </View>

                {/* KTP Alamat */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700"> Alamat Sesuai KTP</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.ktp_address && formik.touched.ktp_address ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('ktp_address')}
                        onBlur={formik.handleBlur('ktp_address')}
                        value={formik.values.ktp_address}
                        placeholder="Masukan KTP "
                        multiline
                        numberOfLines={3}
                    />
                    {formik.errors.ktp_address && formik.touched.ktp_address && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.ktp_address}</Text>
                    )}
                </View>

                {/* Current Alamat */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700"> Alamat Sekarang</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.current_address && formik.touched.current_address ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('current_address')}
                        onBlur={formik.handleBlur('current_address')}
                        value={formik.values.current_address}
                        placeholder="Alamat Sekarang"
                        multiline
                        numberOfLines={3}
                    />
                    {formik.errors.current_address && formik.touched.current_address && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.current_address}</Text>
                    )}
                </View>


                {/* Birth Date */}
                <BirthDatePicker formik={formik} />


                {/* Birth Place */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Tempat Lahir</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.birth_place && formik.touched.birth_place ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('birth_place')}
                        onBlur={formik.handleBlur('birth_place')}
                        value={formik.values.birth_place}
                        placeholder="Masukan Tempat Lahir"
                    />
                    {formik.errors.birth_place && formik.touched.birth_place && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.birth_place}</Text>
                    )}
                </View>

                {/* Email */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Email</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.email && formik.touched.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('email')}
                        onBlur={formik.handleBlur('email')}
                        value={formik.values.email}
                        placeholder="Masukan email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    {formik.errors.email && formik.touched.email && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.email}</Text>
                    )}
                </View>

                {/* Phone */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Nomor Hp</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.phone && formik.touched.phone ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('phone')}
                        onBlur={formik.handleBlur('phone')}
                        value={formik.values.phone}
                        placeholder="Masukan Nomor Hp"
                        keyboardType="phone-pad"
                    />
                    {formik.errors.phone && formik.touched.phone && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.phone}</Text>
                    )}
                </View>

                {/* Gender */}
                <View className="mb-6">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Jenis Kelamin</Text>
                    <View className="flex-row space-x-4">
                        <TouchableOpacity
                            className={`flex-1 p-3 border rounded-lg items-center ${formik.values.sex === 'L' ? 'bg-blue-100 border-blue-500' : 'border-gray-300'
                                }`}
                            onPress={() => formik.setFieldValue('sex', 'L')}
                        >
                            <Text className={formik.values.sex === 'L' ? 'text-blue-700 font-medium' : 'text-gray-700'}>
                                Male
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            className={`flex-1 p-3 border rounded-lg items-center ${formik.values.sex === 'P' ? 'bg-pink-100 border-pink-500' : 'border-gray-300'
                                }`}
                            onPress={() => formik.setFieldValue('sex', 'P')}
                        >
                            <Text className={formik.values.sex === 'P' ? 'text-pink-700 font-medium' : 'text-gray-700'}>
                                Female
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {formik.errors.sex && formik.touched.sex && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.sex}</Text>
                    )}
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                    className={`p-4 rounded-lg items-center ${isLoading ? 'bg-blue-400' : 'bg-blue-600'
                        }`}
                    onPress={() => formik.handleSubmit()}
                    disabled={isLoading}
                >
                    <Text className="font-medium text-white">
                        {isLoading ? 'Processing...' : 'Save Customer'}
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default CustomerForm;