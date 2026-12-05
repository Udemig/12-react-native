// Dinamik ekran: dosya adındaki [id] değişken bir parçadır.
// "/detay/1" adresine gidilirse id = "1", "/detay/2" adresine gidilirse id = "2" olur.

import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const Detay = () => {
  // useLocalSearchParams: adresteki parametreleri okur. Değerler her zaman yazı (string) gelir.
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.sayfa}>
      <Text style={styles.etiket}>Adresten gelen parametre</Text>
      <Text style={styles.deger}>id = {id}</Text>
      <Text style={styles.aciklama}>
        Gerçek bir uygulamada bu id ile sunucudan o ürünün bilgilerini çekip burada gösterirsiniz.
      </Text>
    </View>
  );
};

export default Detay;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 12 },
  etiket: { fontSize: 14, color: "#5C6978" },
  deger: { fontSize: 32, fontWeight: "700", color: "#10151C" },
  aciklama: { fontSize: 16, lineHeight: 24, color: "#3A4654" },
});
