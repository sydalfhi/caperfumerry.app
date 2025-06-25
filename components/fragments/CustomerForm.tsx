import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Customer } from '../../types/customer';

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
    city_code: Yup.string()
        .required('City code is required'),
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
    const formik = useFormik({
        initialValues: {
            cust_name: initialValues?.cust_name || '',
            cust_nik: initialValues?.cust_nik || '',
            ktp_address: initialValues?.ktp_address || '',
            current_address: initialValues?.current_address || '',
            city_code: initialValues?.city_code || '',
            birth_date: initialValues?.birth_date || '',
            birth_place: initialValues?.birth_place || '',
            email: initialValues?.email || '',
            phone: initialValues?.phone || '',
            sex: initialValues?.sex || 'L',
        },
        validationSchema: CustomerSchema,
        onSubmit: (values) => {
            const submissionData = {
                ...values,
                cust_nik: values.cust_nik.toString(),
            };
            onSubmit(submissionData);
        },
    });

    return (
        <ScrollView
            className="flex-1 bg-gray-100"
            contentContainerStyle={{ padding: 16 }}
            keyboardShouldPersistTaps="handled"
        >
            <View className="p-4 bg-white rounded-lg shadow-sm">
                {/* Full Name */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Full Name</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.cust_name && formik.touched.cust_name ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('cust_name')}
                        onBlur={formik.handleBlur('cust_name')}
                        value={formik.values.cust_name}
                        placeholder="Enter full name"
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
                        placeholder="Enter NIK (16 digits)"
                        keyboardType="numeric"
                    />
                    {formik.errors.cust_nik && formik.touched.cust_nik && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.cust_nik}</Text>
                    )}
                </View>

                {/* KTP Address */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">KTP Address</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.ktp_address && formik.touched.ktp_address ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('ktp_address')}
                        onBlur={formik.handleBlur('ktp_address')}
                        value={formik.values.ktp_address}
                        placeholder="Enter KTP address"
                        multiline
                        numberOfLines={3}
                    />
                    {formik.errors.ktp_address && formik.touched.ktp_address && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.ktp_address}</Text>
                    )}
                </View>

                {/* Current Address */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Current Address</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.current_address && formik.touched.current_address ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('current_address')}
                        onBlur={formik.handleBlur('current_address')}
                        value={formik.values.current_address}
                        placeholder="Enter current address"
                        multiline
                        numberOfLines={3}
                    />
                    {formik.errors.current_address && formik.touched.current_address && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.current_address}</Text>
                    )}
                </View>

                {/* City Code */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">City Code</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.city_code && formik.touched.city_code ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('city_code')}
                        onBlur={formik.handleBlur('city_code')}
                        value={formik.values.city_code}
                        placeholder="Enter city code (e.g., 35.78)"
                    />
                    {formik.errors.city_code && formik.touched.city_code && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.city_code}</Text>
                    )}
                </View>

                {/* Birth Date */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Birth Date</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.birth_date && formik.touched.birth_date ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('birth_date')}
                        onBlur={formik.handleBlur('birth_date')}
                        value={formik.values.birth_date}
                        placeholder="YYYY-MM-DD"
                    />
                    {formik.errors.birth_date && formik.touched.birth_date && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.birth_date}</Text>
                    )}
                </View>

                {/* Birth Place */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Birth Place</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.birth_place && formik.touched.birth_place ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('birth_place')}
                        onBlur={formik.handleBlur('birth_place')}
                        value={formik.values.birth_place}
                        placeholder="Enter birth place"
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
                        placeholder="Enter email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    {formik.errors.email && formik.touched.email && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.email}</Text>
                    )}
                </View>

                {/* Phone */}
                <View className="mb-4">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Phone Number</Text>
                    <TextInput
                        className={`p-3 border rounded-lg ${formik.errors.phone && formik.touched.phone ? 'border-red-500' : 'border-gray-300'
                            }`}
                        onChangeText={formik.handleChange('phone')}
                        onBlur={formik.handleBlur('phone')}
                        value={formik.values.phone}
                        placeholder="Enter phone number"
                        keyboardType="phone-pad"
                    />
                    {formik.errors.phone && formik.touched.phone && (
                        <Text className="mt-1 text-sm text-red-600">{formik.errors.phone}</Text>
                    )}
                </View>

                {/* Gender */}
                <View className="mb-6">
                    <Text className="mb-1 text-sm font-medium text-gray-700">Gender</Text>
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