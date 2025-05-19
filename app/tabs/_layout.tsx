// app/_layout.tsx
import { Tabs } from "expo-router";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

export default function LayoutTabs() {
  return (
    <>
      <StatusBar style="dark" />

      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#2f95dc",
          tabBarInactiveTintColor: "#999",
          tabBarStyle: {
            backgroundColor: "#fff",
            borderTopWidth: 1,
            borderTopColor: "#eaeaea",
            paddingBottom: 5,
            height: 60,
          },
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string = "";
            let iconLib: any = Ionicons;

            switch (route.name) {
              case "home":
                iconName = focused ? "home" : "home-outline";
                break;
              case "catalog":
                iconName = focused ? "grid" : "grid-outline";
                break;
              case "transactions":
                iconName = focused ? "swap-vertical" : "swap-vertical-outline";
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
        <Tabs.Screen name="home" />
        <Tabs.Screen name="catalog" />
        <Tabs.Screen name="transactions" />
        <Tabs.Screen name="setting" />

      </Tabs>
    </>
  );
}
