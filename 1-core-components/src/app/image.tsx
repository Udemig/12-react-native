import { StyleSheet, Text, View, Image } from "react-native";

const ImageOrnek = () => {
  return (
    <View style={styles.sayfa}>
      {/* Yerel dosyalarda genişlik ve yükselik opsiyoneldir */}
      <Text style={styles.etiket}>1) Yerel Dosya</Text>
      <Image source={require("../../assets/images/icon.png")} style={styles.yerel} />

      {/* İnternet görsellerinde genişlik ve yükseklik zorunludur */}
      <Text style={styles.etiket}>2) İnternetten Görsel</Text>
      <Image
        source={{
          uri: "https://blog.logrocket.com/wp-content/uploads/2023/09/react-native-styling-tutorial-examples.png",
        }}
        style={styles.yerel}
      />

      {/* Cover, Contain, Stretch */}
      <Text style={styles.etiket}>3) resizeMode: görsel kutuya nasıl sığsın?</Text>

      <View style={styles.kutu}>
        <Image source={require("../../assets/images/icon.png")} style={styles.resim} resizeMode="stretch" />
      </View>

      <View style={styles.kutu}>
        <Image source={require("../../assets/images/icon.png")} style={styles.resim} resizeMode="cover" />
      </View>

      <View style={styles.kutu}>
        <Image source={require("../../assets/images/icon.png")} style={styles.resim} resizeMode="contain" />
      </View>
    </View>
  );
};

export default ImageOrnek;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  etiket: { fontSize: 16, fontWeight: 600, color: "#10151C", marginTop: 8 },
  yerel: {
    width: 96,
    height: 96,
    borderRadius: 20,
  },
  kutu: {
    width: 300,
    height: 100,
    borderWidth: 2,
    flexDirection: "row",
    gap: 12,
  },
  resim: {
    width: "100%",
    height: "100%",
  },
});
