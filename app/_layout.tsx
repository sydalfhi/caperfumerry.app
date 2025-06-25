import { Stack } from "expo-router";
import "../global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 menit
    },
  },
});

const RootLayout = () => {
  return (
    // Provide the client to your App
    <QueryClientProvider client={queryClient}>
      <Stack >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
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