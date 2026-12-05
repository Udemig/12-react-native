import { useState } from "react";
import { StyleSheet, Text, View, Modal, Pressable } from "react-native";

const ModalOrnek = () => {
  const [acik, setAcik] = useState(false);

  return (
    <View style={styles.sayfa}>
      <Pressable style={styles.dugme} onPress={() => setAcik(true)}>
        <Text style={styles.dugmeYazi}>Pencereyi Aç</Text>
      </Pressable>

      <Modal
        visible={acik}
        animationType="slide" // "none", "slide" ya da "fade"
        transparent // arkadaki ekran silik görünsün diye şeffaf yapıyoruz
        onRequestClose={() => setAcik(false)} // Android geri tuşuna basılınca kapat
      >
        <View style={styles.perde}>
          <View style={styles.kart}>
            <Text style={styles.baslik}>Emin misiniz?</Text>
            <Text style={styles.metin}>
              Bu bir Modal penceresi. Kapatmak için aşağıdaki düğmeyi kullan.
            </Text>
            <Pressable style={styles.dugme} onPress={() => setAcik(false)}>
              <Text style={styles.dugmeYazi}>Kapat</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ModalOrnek;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, justifyContent: "center" },
  dugme: {
    backgroundColor: "#10151C",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  dugmeYazi: { color: "#61DAFB", fontSize: 18, fontWeight: "600" },
  // rgba: son sayı şeffaflık (0 = tamamen şeffaf, 1 = tamamen opak)
  perde: {
    flex: 1,
    backgroundColor: "rgba(16, 21, 28, 0.6)",
    justifyContent: "center",
    padding: 24,
  },
  kart: { backgroundColor: "#F4F6F8", borderRadius: 20, padding: 24, gap: 16 },
  baslik: { fontSize: 22, fontWeight: "700", color: "#10151C" },
  metin: { fontSize: 16, lineHeight: 24, color: "#3A4654" },
});
