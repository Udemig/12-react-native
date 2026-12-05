// ÖRNEK 8: Platform ve Ekran Boyutu
// Aynı kod iOS ve Android'de çalışır ama bazen farklı davranmak gerekir:
//  - Platform            : şu an hangi sistemde çalışıyoruz? (ios, android, web)
//  - useWindowDimensions : ekran genişliği/yüksekliği (döndürülünce kendiliğinden güncellenir)
//  - SafeAreaView        : çentik (notch) ve alt çubuk gibi güvenli olmayan alanlardan kaçınır

import { StyleSheet, Text, View, Platform, ScrollView, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PlatformOrnek = () => {
  const { width, height } = useWindowDimensions();

  return (
    // edges: hangi kenarlarda güvenli alan bırakılsın? Üstte başlık çubuğu zaten var, yalnız altı yeter.
    <SafeAreaView edges={["bottom"]} style={styles.sayfa}>
      <View style={styles.kart}>
        <Text style={styles.etiket}>Platform.OS</Text>
        <Text style={styles.deger}>{Platform.OS}</Text>
      </View>

      <View style={styles.kart}>
        <Text style={styles.etiket}>Ekran Boyutu (useWindowDimensions)</Text>
        <Text style={styles.deger}>
          {Math.round(width)} x {Math.round(height)}
        </Text>
      </View>

      <View style={styles.kart}>
        <Text style={styles.etiket}>Platform.select ile platforma özel değer</Text>
        {/* Platform.select (stilin içinde, aşağıda): her platform için ayrı değer verir.
            Gölge iOS'ta shadow*, Android'de elevation ile verilir. */}
        <View style={styles.golgeli}>
          <Text style={styles.golgeYazi}>
            {Platform.select({
              ios: "iOS gölgesi",
              android: "Android gölgesi",
            })}
          </Text>
        </View>
      </View>

      {/* Genişliğe göre farklı çizim: 600'den genişse (tablet gibi) yan yana, değilse alt alta */}
      <View style={[styles.duyarli, { flexDirection: width > 400 ? "row" : "column" }]}>
        <View style={styles.duyarliKutu}>
          <Text style={styles.duyarliYazi}>A</Text>
        </View>
        <View style={styles.duyarliKutu}>
          <Text style={styles.duyarliYazi}>B</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PlatformOrnek;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 16, gap: 12 },
  kart: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: "#D9E0E7",
  },
  etiket: { fontSize: 14, color: "#5C6978" },
  deger: { fontSize: 24, fontWeight: "700", color: "#10151C" },
  golgeYazi: { fontSize: 16, color: "#10151C" },
  duyarli: { gap: 12 },
  duyarliKutu: {
    flex: 1,
    minHeight: 56,
    backgroundColor: "#10151C",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  duyarliYazi: { color: "#61DAFB", fontSize: 22, fontWeight: "700" },
  golgeli: {
    backgroundColor: "#F4F6F8",
    padding: 16,
    borderRadius: 12,
    marginTop: 4,
    // ...Platform.select({...}): seçilen platformun stil nesnesini buraya "yayar".
    // default: {} -> ios/android dışındaki platformlarda (web) ekstra stil yok.
    ...Platform.select({
      ios: {
        shadowColor: "#10151C",
        shadowRadius: 8,
        shadowOpacity: 0.25,
        shadowOffset: { width: 0, height: 4 },
      },
      android: {
        elevation: 6,
      },
      default: {},
    }),
  },
});
