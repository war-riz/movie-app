import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Stack} from "expo-router";
import "./global.css";

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <Stack
                screenOptions={{
                    headerTitleAlign: "center"
                }}>
                <Stack.Screen
                    name="(tabs)"
                    options={{headerShown: false}}
                />
                <Stack.Screen
                    name="movies/[id]"
                    options={{headerShown: false}}
                />
            </Stack>
        </SafeAreaProvider>
    );
}
