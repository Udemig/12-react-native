import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Tickets = () => {
  return (
    <SafeAreaView>
      <View className="px-5 pb-5 pt-2 ">
        <Text className="caption text-white">Biletlerim</Text>
        <Text className="title mt-1 text-white">Biletlerim</Text>
      </View>
    </SafeAreaView>
  );
};

export default Tickets;
