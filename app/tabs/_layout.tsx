import React from 'react'
import { Tabs, useSegments } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";

export default function LayoutTabs() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const segments = useSegments();
  // contoh: segments = ["tabs", "catalog", "scanbarcode"] saat di route /tabs/catalog/scanbarcode
  const isScanBarcode = segments.includes("scanbarcode");


  // Deteksi jika perangkat adalah tablet
  const isTablet = width >= 768;

  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarLabelPosition: "below-icon",
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#2f95dc",
          tabBarInactiveTintColor: "#999",
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopWidth: 1,
            borderTopColor: "#eaeaea",
            paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
            height: 60 + (insets.bottom > 0 ? insets.bottom : 10),
            // Untuk tablet, pastikan tab bar selalu terlihat
            display: isScanBarcode ? "none" : "flex",
            // Untuk tablet, tambahkan padding horizontal agar tidak melebar
            paddingHorizontal: isTablet ? width * 0.2 : 0,
          },
          // Untuk tablet, gunakan icon yang lebih besar
          tabBarIcon: ({ focused, color }) => {
            let iconName: string = "";
            switch (route.name) {
              case "home":
                iconName = focused ? "home" : "home-outline";
                break;
              case "catalog":
                iconName = focused ? "swap-vertical" : "swap-vertical-outline";
                break;
              case "transactions":
                iconName = focused ? "list" : "list-outline";
                break;
              case "setting":
                iconName = focused ? "settings" : "settings-outline";
                break;
              default:
                iconName = "ellipse";
            }

            return <Ionicons name={iconName as any} size={isTablet ? 26 : 22} color={color} />;
          },
          // Untuk tablet, gunakan font yang lebih besar
          tabBarLabelStyle: {
            fontSize: isTablet ? 14 : 12,
          },
        })}
      >
        <Tabs.Screen
          name="home"
          options={{ tabBarLabel: "Home" }}
        />
        <Tabs.Screen
          name="catalog"
          options={{ tabBarLabel: "Transaksi" }}
        />
        <Tabs.Screen
          name="transactions"
          options={{ tabBarLabel: "Riwayat" }}
        />
        <Tabs.Screen
          name="setting"
          options={{ tabBarLabel: "Settings" }}
        />
      </Tabs>
    </>
  );
}