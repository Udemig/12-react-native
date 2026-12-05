import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View, FlatList } from "react-native";

const ORNEKLER = [
  { href: "view-text", baslik: "1. View ve Text", aciklama: "Her ekranın yapı taşları" },
  { href: "image", baslik: "2. Image", aciklama: "Yerel ve internetten görsel" },
  { href: "scrollview", baslik: "3. ScrollView", aciklama: "Kayrılabilir içerik" },
  { href: "textinput", baslik: "4. Text Input", aciklama: "Input girdi alanları" },
  { href: "flatlist", baslik: "5. FlatList", aciklama: "Liste alanı" },
  { href: "switch-activity", baslik: "6. Switch & Activity", aciklama: "" },
  { href: "modal", baslik: "7. Modal", aciklama: "" },
  { href: "platform", baslik: "8. Platform", aciklama: "" },
  { href: "navigation", baslik: "9. Navigasyon", aciklama: "" },
];

const Home = () => {
  // Link elementinin fonksiyon versiyonu
  const router = useRouter();

  return (
    <FlatList
      data={ORNEKLER}
      contentContainerStyle={styles.liste}
      keyExtractor={(item) => item.href}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => router.push(item.href as any)}
          style={({ pressed }) => [styles.kart, pressed && styles.kartBasili]}
        >
          <View>
            <Text style={styles.baslik}>{item.baslik}</Text>
            <Text style={styles.aciklama}>{item.aciklama}</Text>
          </View>
        </Pressable>
      )}
    />
  );
};

export default Home;

const styles = StyleSheet.create({
  liste: { padding: 16, gap: 12 },
  kart: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#D9E0E7",
  },
  kartBasili: { backgroundColor: "#E1F0F6" },
  baslik: { fontSize: 18, fontWeight: 600, color: "#10151C" },
  aciklama: { fontSize: 14, color: "#5C6978", marginTop: 4 },
});
