// Kontrollü bileşen: yazılan değeri state'te tutma.

import { useState } from "react";
import { StyleSheet, Text, View, TextInput } from "react-native";

const TextInputExa = () => {
  // useState: ekranda değişebilen veriyi saklar. [değer,değeriDeğiştiren]
  const [ad, setAd] = useState("");
  const [sifre, setSifre] = useState("");
  const [not, setNot] = useState("");

  return (
    <View style={styles.sayfa}>
      <Text style={styles.etiket}>Ad</Text>
      <TextInput
        placeholder="Adınızı yazın"
        value={ad}
        onChangeText={setAd}
        style={styles.input}
        autoCapitalize="words"
        // keyboardType="numeric"
      />
      <Text>Merhaba, {ad || "yabancı"}!</Text>

      <Text style={styles.etiket}>Şifre</Text>
      <TextInput
        placeholder="Şfire"
        style={styles.input}
        value={sifre}
        onChangeText={setSifre}
        autoCapitalize="none"
        secureTextEntry
      />

      <Text style={styles.etiket}>Not</Text>
      <TextInput
        placeholder="Şfire"
        value={not}
        onChangeText={setNot}
        style={[styles.input, styles.cokSatirli]}
        multiline
      />
      <Text>{not.length} karakter</Text>
    </View>
  );
};

export default TextInputExa;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  etiket: { fontSize: 16, fontWeight: 600, color: "#10151C", marginTop: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 18,
  },
  cokSatirli: { height: 120 },
});
