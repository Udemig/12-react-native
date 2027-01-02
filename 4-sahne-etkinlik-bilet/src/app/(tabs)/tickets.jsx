import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import TicketStub from "../../components/ticket-stub";

const Tickets = () => {
  const tickets = useSelector((store) => store.tickets.list);

  return (
    <SafeAreaView className="screen" edges={["top"]}>
      <View className="px-5 pb-5 pt-2 ">
        <Text className="caption text-white">CÜZDAN</Text>
        <Text className="title mt-1 text-white">Biletlerim</Text>
      </View>

      {tickets.length === 0 ? (
        <View className="empty">
          <View className="empty-icon">
            <Ionicons name="ticket-outline" size={40} color="#D4FF3F" />
          </View>
          <Text className="heading text-center">İlk biletini al</Text>
          <Text className="body mt-2 text-center">
            Bir etkinlik seç, koltuğunu ayır. Biletin burada seni bekleyecek
          </Text>
          <Pressable
            className="btn-primary mt-8 active:opacity-80"
            onPress={() => router.navigate("/")}
          >
            <Ionicons name="compass" size={20} color="#09090b" />
            <Text className="btn-primary-text">Etkinlikleri Keşfet</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={tickets}
          keyExtractor={(t) => t.code}
          contentContainerClassName="pb-10"
          renderItem={({ item, index }) => <TicketStub ticket={item} index={index} />}
        />
      )}
    </SafeAreaView>
  );
};

export default Tickets;
