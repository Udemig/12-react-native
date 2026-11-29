// _layout.tsx: Expo Router'da "bu klsaördeki ekranları nasıl gezerizi" söyleceğiz
// Stack = ekranlar üst üst yığılır, geri tuşuyla bir önceki ekrana dönülür
import { Stack } from "expo-router";

export default function TabLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#10161C" },
        headerTintColor: "#f4f6f8",
        headerTitleStyle: { fontWeight: "700" },
        contentStyle: { backgroundColor: "#F4F6F8" },
      }}
    >
      {/* name = dosya adı, title = "başlık çuvuğundaki yazı" */}
      <Stack.Screen name="index" options={{ title: "React Native Örnekleri" }} />
      <Stack.Screen name="view-text" options={{ title: "View ve Text" }} />
      <Stack.Screen name="image" options={{ title: "Resim" }} />
      <Stack.Screen name="scrollview" options={{ title: "Scrollview" }} />
      <Stack.Screen name="textinput" options={{ title: "TextInput" }} />
    </Stack>
  );
}
