import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Platform, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const BirthDatePicker = ({ formik }) => {
    const [date, setDate] = useState(
        formik.values.birth_date && formik.values.birth_date !== ''
            ? new Date(formik.values.birth_date)
            : new Date()
    );
    const [showPicker, setShowPicker] = useState(false);

    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowPicker(Platform.OS === 'ios'); // Tetap terbuka untuk iOS
        setDate(currentDate);

        if (event.type === 'set') { // Hanya saat date dipilih (bukan dibatalkan)
            const formattedDate = formatDate(currentDate);
            formik.setFieldValue('birth_date', formattedDate);
            formik.setFieldTouched('birth_date', true);
        }
    };

    const showDatepicker = () => {
        setShowPicker(true);
    };

    return (
        <View className="mb-4">
            <Text className="mb-1 text-sm font-medium text-gray-700">Tanggal Lahir</Text>

            <TouchableOpacity
                className={`p-3 border rounded-lg ${formik.errors.birth_date && formik.touched.birth_date ? 'border-red-500' : 'border-gray-300'}`}
                onPress={showDatepicker}
            >
                <Text className={formik.values.birth_date ? "text-black" : "text-gray-400"}>
                    {formik.values.birth_date || "Pilih Tanggal Lahir (YYYY-MM-DD)"}
                </Text>
            </TouchableOpacity>

            {showPicker && (
                Platform.OS === 'android' ? (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={onChange}
                        maximumDate={new Date()}
                    />
                ) : (
                    <Modal
                        transparent={true}
                        animationType="slide"
                        visible={showPicker}
                    >
                        <View className="justify-end flex-1 bg-black/50">
                            <View className="p-4 bg-white rounded-t-2xl">
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display="spinner"
                                    onChange={onChange}
                                    maximumDate={new Date()}
                                    style={{ height: 200 }}
                                />
                                <Button title="Pilih" onPress={() => setShowPicker(false)} />
                            </View>
                        </View>
                    </Modal>
                )
            )}

            {formik.errors.birth_date && formik.touched.birth_date && (
                <Text className="mt-1 text-sm text-red-600">{formik.errors.birth_date}</Text>
            )}
        </View>
    );
};

export default BirthDatePicker;