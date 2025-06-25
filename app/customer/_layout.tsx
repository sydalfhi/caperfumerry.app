import { Stack } from "expo-router";

const CustomerLayout = () => {
    return (
        <Stack >
            <Stack.Screen name="index" options={{ headerShown: true, title: "Daftar Customer" }} />
            <Stack.Screen name="detail" options={{ headerShown: true, title: "Detail Customer" }} />
            <Stack.Screen name="form" options={{ headerShown: true, title: "Form Customer" }} />
        </Stack>
    )
};

export default CustomerLayout;
