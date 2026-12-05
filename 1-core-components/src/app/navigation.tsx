// ÖRNEK 9: Navigasyon (Expo Router)
// Expo Router'da DOSYA ADI = ekran adresidir:
//   src/app/navigasyon.tsx    ->  "/navigasyon"
//   src/app/detay/[id].tsx    ->  "/detay/1", "/detay/2" ... ([id] değişken bir parçadır)
// Ekrana iki yolla gidilir: <Link> bileşeni ya da router.push(...) fonksiyonu.

import { Link, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const NavigationOrnek = () => {
  const router = useRouter();

  return (
    <View style={styles.sayfa}>
      <Text style={styles.baslik}>1) Link bileşeni</Text>
      {/* href: gidilecek adres. Dinamik adreslerde parametre adresin içine yazılır. */}
      <Link href={"/detay/1"}>Ürün 1 detayına git</Link>

      <Text style={styles.baslik}>2) router.push (kod içinden yönlendirme)</Text>
      <Pressable style={styles.dugme} onPress={() => router.push("/detay/2")}>
        <Text style={styles.dugmeYazi}>Ürün 2 detayına git</Text>
      </Pressable>
    </View>
  );
};

export default NavigationOrnek;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 12 },
  baslik: { fontSize: 16, fontWeight: "600", color: "#10151C", marginTop: 12 },
  kod: { fontFamily: "monospace", color: "#0A6A94" },
  link: { fontSize: 18, color: "#0A6A94", textDecorationLine: "underline" },
  dugme: {
    backgroundColor: "#10151C",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  dugmeYazi: { color: "#61DAFB", fontSize: 18, fontWeight: "600" },
  ikincil: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#B9C4D0" },
  ikincilYazi: { color: "#10151C" },
});
