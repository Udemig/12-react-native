import { useState } from "react";
import { StyleSheet, Text, View, Switch, ActivityIndicator } from "react-native";

const SwitchActivity = () => {
  const [bildirim, setBildirim] = useState(true);
  const [yukleniyor, setYukleniyor] = useState(true);

  return (
    <View>
      {/* Switch de kontrollüdür: value state'ten gelir, onValueChange state'i günceller */}
      <View style={styles.satir}>
        <Text>Bildirimler: {bildirim ? "açık" : "kapalı"}</Text>
        <Switch
          onValueChange={setBildirim}
          value={bildirim}
          trackColor={{ false: "#B0C4D0", true: "#61dafb" }}
        />
      </View>

      <View style={styles.satir}>
        <Text>Yükleniyor göster: {bildirim ? "açık" : "kapalı"}</Text>
        <Switch onValueChange={setYukleniyor} value={yukleniyor} />
      </View>

      {/* Koşullu renderlama */}
      {yukleniyor && (
        <View style={styles.kutu}>
          <ActivityIndicator size="large" color="#0A6A94" />
          <Text style={styles.altYazi}>Veriler yükleniyor...</Text>
        </View>
      )}
    </View>
  );
};

export default SwitchActivity;

const styles = StyleSheet.create({
  sayfa: { flex: 1, padding: 24, gap: 16 },
  satir: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
  },
  yazi: { fontSize: 18, color: "#10151C" },
  kutu: { alignItems: "center", gap: 12, paddingVertical: 32 },
  altYazi: { fontSize: 16, color: "#5C6978" },
});
