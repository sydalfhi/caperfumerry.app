import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

const SettingSCreen = () => {
    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">
            <StatusBar style="dark" />
            <View>
                <Text className="mb-4 text-2xl font-bold text-gray-800">Settings</Text>
            </View>
        </SafeAreaView>
    )
}

export default SettingSCreen