import React from 'react'
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LayoutTabs() {
  const insets = useSafeAreaInsets();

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
            paddingBottom: insets.bottom + 10, // Jarak aman dari tombol sistem
            height: 60 + insets.bottom,         // Tinggi total bar
          },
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

            return <Ionicons name={iconName} size={22} color={color} />;
          },
        })}
      >
        <Tabs.Screen
          name="home"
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
        />

      </Tabs>
    </>
  );
}
