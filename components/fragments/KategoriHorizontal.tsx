import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { KategoriHorizontalProps } from '../../types/kategoriType';

const KategoriHorizontal: React.FC<KategoriHorizontalProps> = ({ kategoriList, onKategoriPress }) => {
    const [activeCategory, setActiveCategory] = useState<number | null>(null);

    // Handle case where kategoriList or kategoriList.data might be undefined
    if (!kategoriList?.data) {
        return <Text>No categories available</Text>;
    }

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12, gap: 8 }}
        >
            {kategoriList.data.map((category: any) => (
                <TouchableOpacity
                    key={category.cat_id}
                    className={`px-4 py-2 rounded-full border ${activeCategory === category.cat_id
                        ? 'bg-blue-600 border-blue-600'
                        : 'bg-white border-gray-300'}`}
                    onPress={() => {
                        setActiveCategory(category.cat_id);
                        onKategoriPress(category.cat_id, category.cat_name);
                    }}
                >
                    <Text className={`text-sm font-medium ${activeCategory === category.cat_id
                        ? 'text-white'
                        : 'text-gray-700'}`}>
                        {category.cat_name}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

export default KategoriHorizontal;