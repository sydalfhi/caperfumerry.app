import React from 'react';
import { Stack } from "expo-router";

const CustomerLayout = () => {
    return (
        <Stack>

            <Stack.Screen name="index" options={{ headerShown: true, title: "Checkout", statusBarStyle: "dark", }} />
            <Stack.Screen name="receipts" options={{ headerShown: false }} />
        </Stack>
    );
};

export default CustomerLayout;