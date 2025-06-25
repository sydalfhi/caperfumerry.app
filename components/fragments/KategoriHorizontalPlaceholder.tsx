import React, { useRef, useEffect } from 'react';
import { ScrollView, View, Animated } from 'react-native';

const PulseView = () => {
    const animation = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(animation, {
                    toValue: 0.5,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(animation, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    return (
        <Animated.View
            style={{
                width: 96,
                height: 40,
                marginRight: 12,
                backgroundColor: '#e5e7eb',
                borderRadius: 9999,
                opacity: animation,
            }}
        />
    );
};

const KategoriHorizontalPlaceholder = () => {
    const placeholderArray = Array.from({ length: 6 });

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 12, paddingTop: 30, height: 50 }}
        >
            {placeholderArray.map((_, index) => (
                <PulseView key={index} />
            ))}
        </ScrollView>
    );
};

export default KategoriHorizontalPlaceholder;
