import { View, Text } from "react-native";
import Animated from "react-native-reanimated";
import { Cover } from "./cover";
import { useWindowDimensions } from "react-native";

const Vinyl = ({ url, spinning }) => {
  const { width } = useWindowDimensions();
  const size = Math.min(width - 72, 320);

  return (
    <Animated.View style={{ width: size, height: size }}>
      <Cover source={require("../../assets/images/vinyl.png")} className="absolute inset-0" />

      <View className="absolute inset-0 items-center justify-center">
        <Cover
          source={url?.replace("100x100", "500x500")}
          className={`h-[62%] w-[62%] rounded-full ${spinning ? "animate-spin [animation-duration:8s]" : ""}`}
        />
      </View>
    </Animated.View>
  );
};

export default Vinyl;
