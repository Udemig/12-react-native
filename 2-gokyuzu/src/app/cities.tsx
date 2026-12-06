import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Cities = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#0E1626]">
      <SafeAreaView>
        <View className="flex-row items-center justify-between px-5">
          <Text className="font-outfit-semibold text-3xl text-white">Şehir seç</Text>

          <Pressable
            onPress={() => router.back()}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/10 active:bg-white/20"
          >
            <MaterialCommunityIcons name="close" size={22} color="#fff" />
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Cities;
