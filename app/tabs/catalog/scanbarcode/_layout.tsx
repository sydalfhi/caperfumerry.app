import React from 'react'
import { Stack } from 'expo-router'

const ScanbarcodeLayout = () => {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false,
                    presentation: "modal",
                    tabBarStyle: { display: "none" },
                }}
            />

        </Stack>
    )
}

export default ScanbarcodeLayout;
