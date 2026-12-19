import { View, Text, StyleSheet } from "react-native";
import { Cover } from "./cover";
import { LinearGradient } from "expo-linear-gradient";

const Backdrop = ({ url }) => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {url && (
        <Cover
          source={url.replaceAll("100x100", "200x200")}
          style={StyleSheet.absoluteFill}
          blurRadius={70}
          transition={500}
        />
      )}
      {/* Aşağıya doğru koyulaşsın */}
      <LinearGradient
        colors={["rgba(14,8,24,0.1)", "rgba(14,8,24,0.75)", "#0E0818"]}
        locations={[0, 0.5, 0.9]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
};

export default Backdrop;
