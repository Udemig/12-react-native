import { StyleSheet, Text, View, ScrollView } from "react-native";

// 20 elemanlı bir dizi oluşturalım (1-20)
const SAYILAR = Array.from({ length: 20 }, (_, i) => i + 1);

const Scrollview = () => {
  return (
    <View style={styles.sayfa}>
      <Text style={styles.etiket}>Yatay Kaydırma (horizontal)</Text>

      <ScrollView horizontal contentContainerStyle={styles.yatay} showsHorizontalScrollIndicator={false}>
        {SAYILAR.map((n) => (
          <View key={n} style={styles.kare}>
            <Text style={styles.kareYazi}>{n}</Text>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.etiket}>Dikey Kaydırma (varsayolan)</Text>
      <ScrollView contentContainerStyle={styles.dikeyIcerik}>
        {SAYILAR.map((n) => (
          <View key={n} style={styles.satir}>
            <Text style={styles.satirYazi}>{n}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Scrollview;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  etiket: { fontSize: 16, fontWeight: 600, color: "#10151C", marginTop: 8 },
  kare: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: "#10151C",
    alignItems: "center",
    justifyContent: "center",
  },
  yatay: {
    gap: 12,
  },
  dikey: {
    flex: 1,
  },
  kareYazi: {
    color: "#61dafb",
    fontSize: 25,
    fontWeight: "700",
  },
  dikeyIcerik: {
    gap: 8,
    paddingBottom: 16,
  },
  satir: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D9E0E7",
  },
  satirYazi: {
    fontSize: 16,
    color: "#10151c",
  },
});
