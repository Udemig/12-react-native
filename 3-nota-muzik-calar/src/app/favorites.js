import { View, Text, Pressable, FlatList } from "react-native";
import { useFavorites } from "../lib/favorites";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import SongRow from "../components/song-row";

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <SafeAreaView className="screen">
      <View className="mx-5 mb-5 mt-3 flex-row items-center">
        <Pressable className="btn-round active:scale-90" onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color="white" />
        </Pressable>
        <Text className="title ml-4 text-3xl">Favoriler</Text>
      </View>

      {favorites.length === 0 ? (
        <View className="empty">
          <Ionicons name="musical-notes-outline" size={56} color="rgba(255,255,255,0.35)" />
          <Text className="heading mt-4">Henüz favori yok</Text>
          <Text className="body mt-1 text-center">
            Bir şarkının detayında kalbe dokun, burada görünsün
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(song) => String(song.trackId)}
          contentContainterClassName="px-5 pb-40"
          renderItem={({ item, index }) => <SongRow song={item} index={index} />}
        />
      )}
    </SafeAreaView>
  );
};

export default Favorites;
