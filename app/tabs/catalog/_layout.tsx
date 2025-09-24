import React from 'react'
import { Stack } from "expo-router";

const CatalogLayout = () => {
  return (
    <Stack >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="scanbarcode" options={{ headerShown: false }} />
    </Stack>
  );
};

export default CatalogLayout;
