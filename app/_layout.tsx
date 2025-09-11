import React, { useState } from 'react';

import { Stack } from "expo-router";
import "../global.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from '../lib/query';



const RootLayout = () => {
  return (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <Stack >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="checkout" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
        <Stack.Screen name="tabs" options={{ headerShown: false, statusBarStyle: "dark" }} />
        <Stack.Screen name="customer" options={{ headerShown: false, statusBarStyle: "dark" }} />
        <Stack.Screen
          name="cart"
          options={{
            headerShown: true,
            title: "Keranjang",
            statusBarStyle: "dark",
          }}
        />
   
      </Stack>

    </QueryClientProvider>
  );
};

export default RootLayout;