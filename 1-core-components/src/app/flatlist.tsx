import { StyleSheet, Text, View, FlatList } from "react-native";

const MEYVELER = [
  { id: "1", ad: "Elma", renk: "Kırmızı" },
  { id: "2", ad: "Muz", renk: "Sarı" },
  { id: "3", ad: "Üzüm", renk: "Mor" },
  { id: "4", ad: "Portakal", renk: "Turuncu" },
  { id: "5", ad: "Kivi", renk: "Yeşil" },
  { id: "6", ad: "Çilek", renk: "Kırmızı" },
  { id: "7", ad: "Limon", renk: "Sarı" },
  { id: "8", ad: "Erik", renk: "Mor" },
];

const Card = ({ item }: { item: any }) => {
  return (
    <View style={styles.satir}>
      <Text style={styles.ad}>{item.ad}</Text>
      <Text style={styles.renk}>{item.renk}</Text>
    </View>
  );
};

const FlatListOrnek = () => {
  return (
    <View style={styles.sayfa}>
      <Text style={styles.etiket}>FlatListOrnek</Text>

      <FlatList
        data={MEYVELER} // gösterilecek dizi
        keyExtractor={(item) => item.id} // her satırın benzersiz anahtarı
        // her eleman renderlanıcak bileşen
        renderItem={({ item }) => <Card item={item} />}
        // satırlar arasına çizgi
        ItemSeparatorComponent={() => <View style={styles.ayirici} />}
        // listenin başına
        ListHeaderComponent={<Text style={styles.baslik}>Meyveler ({MEYVELER.length})</Text>}
        // veri yoksa gösterir
        ListEmptyComponent={<Text style={styles.bos}>Liste Boş</Text>}
        // listenin sonuna
        ListFooterComponent={<Text>Toplam: 290₺</Text>}
      />
    </View>
  );
};

export default FlatListOrnek;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  etiket: { fontSize: 16, fontWeight: 600, color: "#10151C", marginTop: 8 },
  dugme: {
    backgroundColor: "#10151C",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  dugmeYazi: { color: "#61DAFB", fontSize: 16, fontWeight: "600" },
  baslik: { fontSize: 20, fontWeight: "700", color: "#10151C", marginBottom: 8 },
  satir: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
  },
  ad: { fontSize: 18, color: "#10151C" },
  renk: { fontSize: 16, color: "#5C6978" },
  ayirici: { height: 8 },
  bos: { textAlign: "center", color: "#5C6978", fontSize: 16, marginTop: 24 },
});
