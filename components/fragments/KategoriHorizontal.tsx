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
            contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 8, height: 50 }}
        >
            {kategoriList.data.map((category: any) => (
                <TouchableOpacity
                    key={category.cat_id}
                    className={`h-10 px-4 py-2 mr-3 rounded-full ${activeCategory === category.cat_id ? 'bg-black' : 'bg-primary'}`}
                    onPress={() => {
                        setActiveCategory(category.cat_id);
                        onKategoriPress(category.cat_id, category.cat_name);
                    }}
                >
                    <Text className="text-sm text-white">{category.cat_name}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

export default KategoriHorizontal;