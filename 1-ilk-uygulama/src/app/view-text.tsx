import { StyleSheet, Text, View } from "react-native";

const ViewText = () => {
  return (
    <View style={styles.sayfa}>
      <Text style={styles.baslik}>Merhaba React Native</Text>

      <Text style={styles.paragraf}>
        Bu cümlenin bir kısmı <Text style={styles.kalin}>kalın</Text> yazıyor olucak
      </Text>

      <Text style={styles.paragraf} numberOfLines={3}>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit minima perferendis perspiciatis iusto quidem
        officiis voluptate molestiae voluptatum. Sint, facilis!
      </Text>

      {/* View'ları iç içer kullanaibliriz */}
      <View style={styles.kutu}>
        <Text style={styles.kutuYazi}>Bu bir view içindeki text</Text>
      </View>
    </View>
  );
};

export default ViewText;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  baslik: { fontSize: 28, fontWeight: "700", color: "#10151C" },
  paragraf: { fontSize: 18, lineHeight: 26, color: "#3A4654" },
  kalin: { fontWeight: "700" },
  kutu: { backgroundColor: "#10151C", padding: 20, borderRadius: 16 },
  kutuYazi: { color: "#61dafb", fontSize: 18 },
});
