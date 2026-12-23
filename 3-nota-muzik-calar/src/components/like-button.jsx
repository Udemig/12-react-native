import { Pressable } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";

const LikeButton = ({ onPress, active, size = 26 }) => {
  return (
    <Pressable onPress={onPress} hitSlop={10}>
      <Animated.View key={String(active)} entering={ZoomIn.springify()}>
        <Ionicons
          name={active ? "heart" : "heart-outline"}
          size={size}
          color={active ? "#FF4D8D" : "white"}
        />
      </Animated.View>
    </Pressable>
  );
};

export default LikeButton;
